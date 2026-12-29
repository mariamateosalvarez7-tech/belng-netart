// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD20WKdXAkTL-9XlnIKmfwDvFLPYZo4FT0",
  authDomain: "belng-netart.firebaseapp.com",
  projectId: "belng-netart",
  storageBucket: "belng-netart.firebasestorage.app",
  messagingSenderId: "803084297098",
  appId: "1:803084297098:web:b134f54778f0f56b215e73",
  measurementId: "G-N8VYPQDD52"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);