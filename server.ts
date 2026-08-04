import express from 'express';
import path from 'path';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import Razorpay from 'razorpay';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Razorpay client to prevent crashes if keys are not configured yet
let razorpayInstance: Razorpay | null = null;

function getRazorpay(): Razorpay {
  if (!razorpayInstance) {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      throw new Error('RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET environment variable is missing');
    }
    razorpayInstance = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });
  }
  return razorpayInstance;
}

// Create Razorpay Order
app.post('/api/create-order', async (req, res) => {
  try {
    const { amount, currency, receipt } = req.body;

    if (!amount || typeof amount !== 'number') {
      return res.status(400).json({ error: 'Amount is required and must be a number.' });
    }

    if (amount < 100) {
      return res.status(400).json({ error: 'Minimum amount is 100 paise (₹1).' });
    }

    const rzp = getRazorpay();
    const options = {
      amount: amount, // in paise
      currency: currency || 'INR',
      receipt: receipt || `receipt_order_${Date.now()}`,
    };

    const order = await rzp.orders.create(options);
    res.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error: any) {
    console.error('Error creating Razorpay order:', error);
    if (error.message?.includes('missing') || error.message?.includes('environment variable')) {
      return res.status(401).json({ error: 'Razorpay API credentials are not configured on the server.' });
    }
    res.status(500).json({ error: 'Failed to create order. Please try again later.' });
  }
});

// Verify Payment Signature
app.post('/api/verify-payment', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: 'Missing required validation fields.' });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return res.status(500).json({ error: 'Server is not configured with Razorpay Secret.' });
    }

    // HMAC-SHA256 signature generation: order_id + "|" + payment_id
    const generated_signature = crypto
      .createHmac('sha256', keySecret)
      .update(razorpay_order_id + '|' + razorpay_payment_id)
      .digest('hex');

    if (generated_signature === razorpay_signature) {
      res.json({ success: true, message: 'Payment verified successfully.' });
    } else {
      res.status(400).json({ success: false, error: 'Payment signature mismatch.' });
    }
  } catch (error: any) {
    console.error('Error verifying payment signature:', error);
    res.status(500).json({ error: 'Failed to verify payment.' });
  }
});

// Helper to resolve primary site URL for Sitemaps & SEO (avoids internal .run.app URLs)
function getSiteBaseUrl(req: express.Request): string {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL.replace(/\/$/, '');
  }

  const rawHost = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().toLowerCase();

  if (rawHost.includes('btug.in')) {
    const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
    return `${proto}://${rawHost.split(',')[0].trim()}`;
  }

  if (rawHost.includes('btug2026.org')) {
    const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
    return `${proto}://${rawHost.split(',')[0].trim()}`;
  }

  // Default canonical domain for Google Search Console & Sitemaps
  return 'https://btug.in';
}

// Sitemap XML Endpoint
app.get('/sitemap.xml', (req, res) => {
  const baseUrl = getSiteBaseUrl(req);

  const routes = [
    { path: '', priority: '1.0', changefreq: 'daily' },
    { path: 'about', priority: '0.9', changefreq: 'weekly' },
    { path: 'tracks', priority: '0.9', changefreq: 'weekly' },
    { path: 'agenda', priority: '0.95', changefreq: 'daily' },
    { path: 'speakers', priority: '0.9', changefreq: 'daily' },
    { path: 'attend', priority: '1.0', changefreq: 'daily' },
    { path: 'cfp', priority: '0.85', changefreq: 'weekly' },
    { path: 'volunteer', priority: '0.8', changefreq: 'weekly' },
    { path: 'sponsors', priority: '0.85', changefreq: 'weekly' },
    { path: 'venue', priority: '0.8', changefreq: 'monthly' },
    { path: 'resources', priority: '0.75', changefreq: 'weekly' },
    { path: 'blog', priority: '0.85', changefreq: 'daily' },
    { path: 'community', priority: '0.8', changefreq: 'daily' },
  ];

  const lastMod = new Date().toISOString().split('T')[0];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => {
    const fullUrl = r.path ? `${baseUrl}/${r.path}` : `${baseUrl}/`;
    return `  <url>
    <loc>${fullUrl}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>`;

  res.header('Content-Type', 'application/xml; charset=utf-8');
  res.send(xml);
});

// Robots.txt Endpoint
app.get('/robots.txt', (req, res) => {
  const baseUrl = getSiteBaseUrl(req);

  const content = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;

  res.header('Content-Type', 'text/plain; charset=utf-8');
  res.send(content);
});

// Vite middleware integration for asset serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
