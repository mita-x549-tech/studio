import { initializeApp, getApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

// Provides a single, initialized Firebase app instance
let firebaseApp: FirebaseApp;

function initializeFirebase(): { app: FirebaseApp; auth: Auth; firestore: Firestore } {
  if (!getApps().length) {
    firebaseApp = initializeApp(firebaseConfig);
  } else {
    firebaseApp = getApp();
  }
  
  const auth = getAuth(firebaseApp);
  const firestore = getFirestore(firebaseApp);

  return { app: firebaseApp, auth, firestore };
}

export { initializeFirebase };
export * from './provider';
export * from './auth/use-user';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
