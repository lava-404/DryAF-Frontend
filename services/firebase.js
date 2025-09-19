
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyCkNON4AM4QRMVwBM-O5Xq6BaMfhrr21lY",
  authDomain: "dryaf12.firebaseapp.com",
  projectId: "dryaf12",
  storageBucket: "dryaf12.firebasestorage.app",
  messagingSenderId: "618882018993",
  appId: "1:618882018993:web:d9de47754523909243bc90",
  measurementId: "G-9PGY6MCCW5"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const provider = new GoogleAuthProvider();
const auth = getAuth(app)


export {auth, provider}