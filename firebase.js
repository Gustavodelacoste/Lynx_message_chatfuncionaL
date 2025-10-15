// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";  // ✅ Certifique-se de importar


const firebaseConfig = {
  apiKey: "AIzaSyBUwmYq74VS6F3j_yWItwZuQC3L07ceZpU",
  authDomain: "voxtalk69.firebaseapp.com",
  projectId: "voxtalk69",
  storageBucket: "voxtalk69.appspot.com",  // corrigido para .appspot.com
  messagingSenderId: "1043297074595",
  appId: "1:1043297074595:web:6a56c7c65e0854ad2a6e16",
  measurementId: "G-XQQHW2F4HC"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);  // ✅ Exportando storage
