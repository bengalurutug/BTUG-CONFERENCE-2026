# Security Specification: BTUG 2026 Conference App

## 1. Data Invariants
- **Public Visibility**: Speakers, Sessions, Sponsors, Volunteers, and Blogs must be read-only for anonymous or non-admin users to prevent vandalism of the event schedule.
- **Admin Access**: Only users authenticated with the verified email `bengalurutug@gmail.com` can perform write operations (create, update, delete) on Speakers, Sessions, Sponsors, Volunteers, and Blogs.
- **Public Submissions**: Guest Registrations, Speaker CFPs, and Volunteer Applications can be submitted (created) by any user (authenticated or unauthenticated), but they cannot be updated or deleted by the public.
- **No Shadow Fields**: Strictly enforce strict keys on creation and modification of any document to block "Ghost Field" injections.
- **ID Integrity**: All document IDs must conform to alphanumeric characters and be bounded in size to prevent Resource Poisoning or "Denial of Wallet" attacks.

## 2. The "Dirty Dozen" Payloads
The following payloads attempt to violate security boundaries and must be blocked with `PERMISSION_DENIED`.

1. **Payload 1: Anonymous Speaker Creation** (Injecting unauthorized speaker)
   - *Target*: `/speakers/hacked-speaker`
   - *Data*: `{ "id": "hacked-speaker", "name": "Vandal", "company": "Shadow Org" }`
   - *Condition*: Anonymous user attempts write.

2. **Payload 2: Session Schedule Manipulation** (Moving keynote session to a different slot)
   - *Target*: `/sessions/sess-1`
   - *Data*: `{ "startTime": "03:00 AM", "endTime": "04:00 AM" }`
   - *Condition*: Non-admin user attempts update.

3. **Payload 3: Sponsor Tier Escalation** (Promoting standard sponsor to Title Sponsor)
   - *Target*: `/sponsors/spon-1`
   - *Data*: `{ "tier": "Title Sponsor" }`
   - *Condition*: Non-admin user attempts update.

4. **Payload 4: Shadow Field Injection in Registration** (Adding `isVerified: true` or `vipPass: true`)
   - *Target*: `/registrations/reg-1`
   - *Data*: `{ "id": "reg-1", "name": "Eve", "email": "eve@evil.com", "ticketType": "Standard Pass", "ticketCode": "EVIL-123", "isVerified": true, "ghostField": "bad" }`
   - *Condition*: Public registration attempts shadow injection.

5. **Payload 5: ID Poisoning Attack** (Extremely long document ID)
   - *Target*: `/speakers/` + "A" * 1000
   - *Data*: `{ "id": "A"*1000, "name": "Crash", "company": "Target" }`
   - *Condition*: ID length exceeding 128 characters.

6. **Payload 6: Unauthorized CFP Deletion** (Deleting someone else's presentation abstract)
   - *Target*: `/cfpSubmissions/sub-1`
   - *Condition*: Non-admin attempts deletion.

7. **Payload 7: Unauthorized CFP Approval** (Bypassing committee review)
   - *Target*: `/cfpSubmissions/sub-1`
   - *Data*: `{ "status": "Approved" }`
   - *Condition*: Non-admin attempts to update status to "Approved".

8. **Payload 8: Volunteer Application Spoofing** (Overwriting someone else's application)
   - *Target*: `/volunteerApplications/app-1`
   - *Data*: `{ "status": "Approved" }`
   - *Condition*: Non-admin user attempts update.

9. **Payload 9: Blog Content Defacement** (Modifying scheduled announcement)
   - *Target*: `/blogs/blog-1`
   - *Data*: `{ "content": "Defaced content" }`
   - *Condition*: Non-admin user attempts update.

10. **Payload 10: Registration Tampering** (Modifying ticket code after registration)
    - *Target*: `/registrations/reg-1`
    - *Data*: `{ "ticketCode": "FREE-VIP-PASS" }`
    - *Condition*: Non-admin attempts update.

11. **Payload 11: Invalid ID Character Injection** (Using directory traversal/XSS characters in ID)
    - *Target*: `/speakers/spk-../html`
    - *Data*: `{ "id": "spk-../html", "name": "XSS", "company": "Test" }`
    - *Condition*: Non-alphanumeric/hyphen/underscore document ID.

12. **Payload 12: Invalid Type Injection in Registration** (Passing integer for name)
    - *Target*: `/registrations/reg-2`
    - *Data*: `{ "id": "reg-2", "name": 12345, "email": "valid@email.com", "ticketType": "Standard Pass", "ticketCode": "BTUG-12" }`
    - *Condition*: Field `name` fails type check `is string`.

## 3. Test Runner Specification
Below is the outline for testing the rules.
Tests are designed to execute locally or via Emulator in real deployments. The security rules will enforce these rejections at the firestore parser level.
