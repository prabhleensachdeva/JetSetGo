// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBMl9EUNEBfQODZzVVVTGlWGSb_bO8OkMY",
  authDomain: "jetsetgo-53efc.firebaseapp.com",
  projectId: "jetsetgo-53efc",
  storageBucket: "jetsetgo-53efc.firebasestorage.app",
  messagingSenderId: "142549672090",
  appId: "1:142549672090:web:a04f4715338205bc4eff23",
  measurementId: "G-EZ7D70YK11"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db=getFirestore(app);
//const analytics = getAnalytics(app);

