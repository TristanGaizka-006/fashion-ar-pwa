// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

// Firebase configuration

const firebaseConfig = {
  apiKey: "AIzaSyBo56R50lH8m0yr7w5tM5ABGZ8J77s15eQ",
  authDomain: "fashion-ar-ecommerce.firebaseapp.com",
  projectId: "fashion-ar-ecommerce",
  storageBucket: "fashion-ar-ecommerce.firebasestorage.app",
  messagingSenderId: "211335780859",
  appId: "1:211335780859:web:6ff34670636efa2d54d35e",
  measurementId: "G-6XHSZF4LKB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const db = getFirestore(app);
enableIndexedDbPersistence(db)
  .then(() => {
    console.log('Firestore offline persistence enabled');
  })
  .catch((err) => {
    console.warn('Persistence error:', err.code);
  });
const storage = getStorage(app);
const auth = getAuth(app);

// Export services
export { db, storage, auth };
export default app;