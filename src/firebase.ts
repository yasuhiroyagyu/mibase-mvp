// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔽 Firebaseの設定（ここをFirebaseコンソールからコピペ）
const firebaseConfig = {
  apiKey: "AIzaSyB-pkxUYTDrKND1GgV4qIC9vqk49oZDYfA",
  authDomain: "miba-a9b79.firebaseapp.com",
  projectId: "miba-a9b79",
  storageBucket: "miba-a9b79.appspot.com",
  messagingSenderId: "8781760199",
  appId: "1:8781760199:web:4d3de56d11d671bf48e0e2"
};

// Firebaseを初期化
const app = initializeApp(firebaseConfig);

// 認証とDBを使うためのexport
export const auth = getAuth(app);
export const db = getFirestore(app);
