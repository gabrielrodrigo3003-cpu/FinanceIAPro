import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAVe1QNZ0trX4Z6e24LezYpkCQnEHbdUGU",
  authDomain: "gen-lang-client-0234957828.firebaseapp.com",
  projectId: "gen-lang-client-0234957828",
  storageBucket: "gen-lang-client-0234957828.firebasestorage.app",
  messagingSenderId: "729885255087",
  appId: "1:729885255087:web:9476f9e16bcbaf6c7f7b5a"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
