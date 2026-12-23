import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { setPersistence, browserLocalPersistence } from "firebase/auth";

const EnvValues = [
  "VITE_FIREBASE_APIKEY",
  "VITE_FIREBASE_AUTHDOMAIN",
  "VITE_FIREBASE_PROJECTID",
  "VITE_FIREBASE_STORAGEBUCKET",
  "VITE_FIREBASE_MESSAGINGSENDERID",
  "VITE_FIREBASE_APPID",
  "VITE_FIREBASE_MEASUREMENTID",
];

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTHDOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECTID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGEBUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGINGSENDERID,
  appId: import.meta.env.VITE_FIREBASE_APPID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENTID,
};

// Initialize Firebase
EnvValues.forEach((name) => {
  if (!import.meta.env[name]) throw new Error(name);
});
const Client = initializeApp(firebaseConfig);
const db = getFirestore(Client);
const auth = getAuth(Client);
setPersistence(auth, browserLocalPersistence);

export { db, auth, Client };
