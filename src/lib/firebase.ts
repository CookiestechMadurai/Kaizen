import { FirebaseApp, getApps, initializeApp } from 'firebase/app';
import { getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
};

const rawBucket =
  (import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined) ||
  'i-green-tech.firebasestorage.app';

const storageBucketUrl = rawBucket.startsWith('gs://')
  ? rawBucket
  : `gs://${rawBucket}`;

export function isFirebaseStorageConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.authDomain &&
      firebaseConfig.projectId &&
      firebaseConfig.appId,
  );
}

function getFirebaseApp(): FirebaseApp {
  const existing = getApps();
  if (existing.length > 0) return existing[0];
  return initializeApp(firebaseConfig);
}

export async function uploadKaizenMedia(
  file: File,
  clientId: string,
  propertyId: string,
): Promise<string> {
  if (!isFirebaseStorageConfigured()) {
    throw new Error(
      'Firebase is not configured. Add VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, VITE_FIREBASE_PROJECT_ID, and VITE_FIREBASE_APP_ID from your Kaizen Firebase project to .env.',
    );
  }

  const app = getFirebaseApp();
  const storage = getStorage(app, storageBucketUrl);
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storageRef = ref(
    storage,
    `kaizen/${clientId}/${propertyId}/${Date.now()}-${safeName}`,
  );

  const snapshot = await uploadBytes(storageRef, file, {
    contentType: file.type || undefined,
  });
  return getDownloadURL(snapshot.ref);
}
