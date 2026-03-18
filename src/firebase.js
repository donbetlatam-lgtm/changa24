import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBB7erlC1cUbncjnwxCEtAP0Q6L4-my_ow",
  authDomain: "changa24-4848d.firebaseapp.com",
  projectId: "changa24-4848d",
  storageBucket: "changa24-4848d.firebasestorage.app",
  messagingSenderId: "212967416788",
  appId: "1:212967416788:web:0673f01a4cf0fe24d2ac41",
  measurementId: "G-QEYETLQP7M"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
