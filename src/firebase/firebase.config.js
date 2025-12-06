import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAx95KnjT3iHrrFmzos1UOv07e7MetvQeE",
  authDomain: "pawmart-shop.firebaseapp.com",
  projectId: "pawmart-shop",
  storageBucket: "pawmart-shop.firebasestorage.app",
  messagingSenderId: "414705808732",
  appId: "1:414705808732:web:9aec5e2f29775b1edabd99",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
