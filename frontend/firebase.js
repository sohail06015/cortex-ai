import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  GithubAuthProvider,
} from "firebase/auth";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBxM4VEqJbOglZ_FC0e12NyIIEWHf18zdU",
  authDomain: "cortex-ai-d214e.firebaseapp.com",
  projectId: "cortex-ai-d214e",
  storageBucket: "cortex-ai-d214e.firebasestorage.app",
  messagingSenderId: "468713351980",
  appId: "1:468713351980:web:1da499b7f456ae4deb9a89",
  measurementId: "G-874REG37J4"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();

export const githubProvider = new GithubAuthProvider();