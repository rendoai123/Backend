// Firebase initialization and exports (reads config from Vite env variables)
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const {
  VITE_FIREBASE_API_KEY,
  VITE_FIREBASE_AUTH_DOMAIN,
  VITE_FIREBASE_PROJECT_ID,
  VITE_FIREBASE_STORAGE_BUCKET,
  VITE_FIREBASE_MESSAGING_SENDER_ID,
  VITE_FIREBASE_APP_ID,
  VITE_FIREBASE_MEASUREMENT_ID,
} = import.meta.env as Record<string, string | undefined>;

function ensure(key: string, value?: string) {
  if (!value) throw new Error(`Missing required env var: ${key}`);
  return value;
}

const firebaseConfig = {
  apiKey: ensure('VITE_FIREBASE_API_KEY', VITE_FIREBASE_API_KEY),
  authDomain: ensure('VITE_FIREBASE_AUTH_DOMAIN', VITE_FIREBASE_AUTH_DOMAIN),
  projectId: ensure('VITE_FIREBASE_PROJECT_ID', VITE_FIREBASE_PROJECT_ID),
  storageBucket: ensure('VITE_FIREBASE_STORAGE_BUCKET', VITE_FIREBASE_STORAGE_BUCKET),
  messagingSenderId: ensure('VITE_FIREBASE_MESSAGING_SENDER_ID', VITE_FIREBASE_MESSAGING_SENDER_ID),
  appId: ensure('VITE_FIREBASE_APP_ID', VITE_FIREBASE_APP_ID),
  measurementId: VITE_FIREBASE_MEASUREMENT_ID || undefined,
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
