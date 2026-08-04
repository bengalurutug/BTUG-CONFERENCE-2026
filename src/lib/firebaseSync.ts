import { 
  collection, doc, getDocs, setDoc, addDoc, deleteDoc, 
  updateDoc, onSnapshot, query, writeBatch 
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from './firebase';
import { Speaker, Session, Sponsor, Volunteer, VolunteerApplication, SpeakerCFP, Registration, BlogPost, CommunityMedia, NewsletterSubscription } from '../types';
import { 
  SPEAKERS_DATA, SESSIONS_DATA, SPONSORS_DATA, 
  VOLUNTEERS_DATA, BLOG_DATA 
} from '../data';

// Generic sync helper
export function syncCollection<T>(
  collectionName: string,
  onUpdate: (data: T[]) => void,
  fallbackData?: T[]
) {
  const colRef = collection(db, collectionName);
  
  return onSnapshot(
    colRef,
    (snapshot) => {
      const items: T[] = [];
      snapshot.forEach((doc) => {
        items.push({ ...doc.data() } as T);
      });
      
      if (items.length === 0 && fallbackData) {
        onUpdate(fallbackData);
        // If the user is the admin and the collection is empty in Firestore, trigger seeding
        const user = auth.currentUser;
        if (user && user.email === 'bengalurutug@gmail.com' && user.emailVerified) {
          seedCollection(collectionName, fallbackData);
        }
      } else {
        onUpdate(items);
      }
    },
    (error) => {
      // If permission is denied but we have fallbackData, fall back gracefully
      if (fallbackData) {
        onUpdate(fallbackData);
      }
      handleFirestoreError(error, OperationType.LIST, collectionName);
    }
  );
}

// Seeding helper using batch
async function seedCollection<T>(collectionName: string, data: T[]) {
  try {
    const batch = writeBatch(db);
    data.forEach((item: any) => {
      const docRef = doc(db, collectionName, item.id);
      batch.set(docRef, item);
    });
    await batch.commit();
    console.log(`Successfully seeded collection: ${collectionName}`);
  } catch (error) {
    console.error(`Error seeding ${collectionName}:`, error);
  }
}

// --- CRUD OPERATIONS ---

// 1. Registrations
export async function addRegistration(reg: Registration) {
  const path = `registrations/${reg.id}`;
  try {
    const docRef = doc(db, 'registrations', reg.id);
    await setDoc(docRef, reg);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteRegistration(id: string) {
  const path = `registrations/${id}`;
  try {
    const docRef = doc(db, 'registrations', id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateRegistration(id: string, updates: Partial<Registration>) {
  const path = `registrations/${id}`;
  try {
    const docRef = doc(db, 'registrations', id);
    await updateDoc(docRef, updates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// 2. CFP Submissions
export async function addCFPSubmission(cfp: SpeakerCFP) {
  const path = `cfpSubmissions/${cfp.id}`;
  try {
    const docRef = doc(db, 'cfpSubmissions', cfp.id);
    await setDoc(docRef, cfp);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateCFPSubmission(id: string, updates: Partial<SpeakerCFP>) {
  const path = `cfpSubmissions/${id}`;
  try {
    const docRef = doc(db, 'cfpSubmissions', id);
    await updateDoc(docRef, updates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// 3. Volunteer Applications
export async function addVolunteerApplication(app: VolunteerApplication) {
  const path = `volunteerApplications/${app.id}`;
  try {
    const docRef = doc(db, 'volunteerApplications', app.id);
    await setDoc(docRef, app);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateVolunteerApplication(id: string, updates: Partial<VolunteerApplication>) {
  const path = `volunteerApplications/${id}`;
  try {
    const docRef = doc(db, 'volunteerApplications', id);
    await updateDoc(docRef, updates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// 4. Speakers
export async function addSpeaker(speaker: Speaker) {
  const path = `speakers/${speaker.id}`;
  try {
    const docRef = doc(db, 'speakers', speaker.id);
    await setDoc(docRef, speaker);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteSpeaker(id: string) {
  const path = `speakers/${id}`;
  try {
    const docRef = doc(db, 'speakers', id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateSpeaker(id: string, updates: Partial<Speaker>) {
  const path = `speakers/${id}`;
  try {
    const docRef = doc(db, 'speakers', id);
    await updateDoc(docRef, updates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// 5. Sessions
export async function addSession(session: Session) {
  const path = `sessions/${session.id}`;
  try {
    const docRef = doc(db, 'sessions', session.id);
    await setDoc(docRef, session);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteSession(id: string) {
  const path = `sessions/${id}`;
  try {
    const docRef = doc(db, 'sessions', id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateSession(id: string, updates: Partial<Session>) {
  const path = `sessions/${id}`;
  try {
    const docRef = doc(db, 'sessions', id);
    await updateDoc(docRef, updates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// 6. Sponsors
export async function addSponsor(sponsor: Sponsor) {
  const path = `sponsors/${sponsor.id}`;
  try {
    const docRef = doc(db, 'sponsors', sponsor.id);
    await setDoc(docRef, sponsor);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteSponsor(id: string) {
  const path = `sponsors/${id}`;
  try {
    const docRef = doc(db, 'sponsors', id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateSponsor(id: string, updates: Partial<Sponsor>) {
  const path = `sponsors/${id}`;
  try {
    const docRef = doc(db, 'sponsors', id);
    await updateDoc(docRef, updates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// 7. Volunteers
export async function addVolunteer(volunteer: Volunteer) {
  const path = `volunteers/${volunteer.id}`;
  try {
    const docRef = doc(db, 'volunteers', volunteer.id);
    await setDoc(docRef, volunteer);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteVolunteer(id: string) {
  const path = `volunteers/${id}`;
  try {
    const docRef = doc(db, 'volunteers', id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateVolunteer(id: string, updates: Partial<Volunteer>) {
  const path = `volunteers/${id}`;
  try {
    const docRef = doc(db, 'volunteers', id);
    await updateDoc(docRef, updates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// 8. Blogs
export async function addBlog(blog: BlogPost) {
  const path = `blogs/${blog.id}`;
  try {
    const docRef = doc(db, 'blogs', blog.id);
    await setDoc(docRef, blog);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteBlog(id: string) {
  const path = `blogs/${id}`;
  try {
    const docRef = doc(db, 'blogs', id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateBlog(id: string, updates: Partial<BlogPost>) {
  const path = `blogs/${id}`;
  try {
    const docRef = doc(db, 'blogs', id);
    await updateDoc(docRef, updates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// 9. Community Media
export async function addCommunityMedia(media: CommunityMedia) {
  const path = `communityMedia/${media.id}`;
  try {
    const docRef = doc(db, 'communityMedia', media.id);
    await setDoc(docRef, media);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteCommunityMedia(id: string) {
  const path = `communityMedia/${id}`;
  try {
    const docRef = doc(db, 'communityMedia', id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateCommunityMedia(id: string, updates: Partial<CommunityMedia>) {
  const path = `communityMedia/${id}`;
  try {
    const docRef = doc(db, 'communityMedia', id);
    await updateDoc(docRef, updates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// 10. Newsletter Subscriptions
export async function addNewsletterSubscription(sub: NewsletterSubscription) {
  const path = `newsletterSubscriptions/${sub.id}`;
  try {
    const docRef = doc(db, 'newsletterSubscriptions', sub.id);
    await setDoc(docRef, sub);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

