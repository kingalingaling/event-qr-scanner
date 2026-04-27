// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "tickettrack-2f5b8.firebaseapp.com",
  projectId: "tickettrack-2f5b8",
  storageBucket: "tickettrack-2f5b8.firebasestorage.app",
  messagingSenderId: "193979629987",
  appId: "1:193979629987:web:78b0e3a41261794f619a16",
  measurementId: "G-JTQV6TE84T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
// export const db = getFirestore(app)
export const auth = getAuth(app)