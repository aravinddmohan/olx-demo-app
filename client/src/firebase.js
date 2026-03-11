import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyDBYTsab39ba61IeecwjgymfeT0X5cumXA",
  authDomain: "olx-notify-demo.firebaseapp.com",
  projectId: "olx-notify-demo",
  storageBucket: "olx-notify-demo.firebasestorage.app",
  messagingSenderId: "56756238625",
  appId: "1:56756238625:web:8ca2a215b271f2b945a660",
  measurementId: "G-082KYMRSHT",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const messaging = getMessaging(app);
