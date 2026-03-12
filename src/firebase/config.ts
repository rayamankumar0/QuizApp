// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAxhnpRZcsV5oTGiLmp68udOAm0ZI6yOSc",
  authDomain: "quiz-2ccc4.firebaseapp.com",
  projectId: "quiz-2ccc4",
  storageBucket: "quiz-2ccc4.firebasestorage.app",
  messagingSenderId: "1025096571039",
  appId: "1:1025096571039:web:02a1cb21f3c587300c6aaa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const DB = getFirestore(app)
export const AUTH = getAuth(app)
export const googleProvider = new GoogleAuthProvider()