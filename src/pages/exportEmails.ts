import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import { writeFileSync } from "fs";

// Firebase 設定（自分のプロジェクトの config を貼る）
const firebaseConfig = {
  apiKey: "AIzaSyB-pkxUYTDrKND1GgV4qIC9vqk49oZDYfA",
  authDomain: "miba-a9b79.firebaseapp.com",
  projectId: "miba-a9b79",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function exportEmails() {
  const snap = await getDocs(collection(db, "users"));
  // email フィールドだけ抜き出し
  const emails = snap.docs.map(d => d.data().email || "");
  // 改行区切りで CSV に保存
  writeFileSync("emails.csv", emails.join("\n"));
  console.log("✅ emails.csv にメール一覧を出力しました");
}

exportEmails();
