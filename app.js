// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCWwTqAv8jZwikNAIPpBl65O9UI3R-VTLY",
  authDomain: "freud-1183e.firebaseapp.com",
  projectId: "freud-1183e",
  storageBucket: "freud-1183e.firebasestorage.app",
  messagingSenderId: "953923333256",
  appId: "1:953923333256:web:6ba23afb2a0cd49fdf033d",
  measurementId: "G-N08ZZSMQBN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);