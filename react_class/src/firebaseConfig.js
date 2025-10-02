// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA-Yb3hbXxHYY-lnuKquT2HL6Sqy6yaUlA",
  authDomain: "todo-9a7dc.firebaseapp.com",
  projectId: "todo-9a7dc",
  storageBucket: "todo-9a7dc.firebasestorage.app",
  messagingSenderId: "528579578257",
  appId: "1:528579578257:web:e695fb468a409cd5c8b230",
  measurementId: "G-00WEWC8WND"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default firebaseConfig;