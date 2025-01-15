// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyBbluus7tSYMynO6IOz6iU0CX-HbTePOrQ',
  authDomain: 'fast-food-wala.firebaseapp.com',
  projectId: 'fast-food-wala',
  storageBucket: 'fast-food-wala.firebasestorage.app',
  messagingSenderId: '1097297501852',
  appId: '1:1097297501852:web:3395a39ac97a4e1c6b5759',
  measurementId: 'G-LHPTYL5XC2',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
