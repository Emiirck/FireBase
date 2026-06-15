
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyBzC_PgNWUdk3oU9jwqF-vRdaW4nvY0mSQ",
  authDomain: "pollamundialista-e3fe3.firebaseapp.com",
  projectId: "pollamundialista-e3fe3",
  storageBucket: "pollamundialista-e3fe3.firebasestorage.app",
  messagingSenderId: "948443542979",
  appId: "1:948443542979:web:4d8c2a781b0e2819d47976",
  measurementId: "G-PBEY32LQRR"
};


const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Error al autenticar con Google:", error);
    throw error;
  }
};

export const logout = () => signOut(auth);