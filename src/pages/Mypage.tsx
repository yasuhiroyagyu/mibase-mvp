import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

type Task = {
  title: string;
  description: string;
  point: number;
  deadline: string;
  image: string;
};

export default function MyPage() {
  const [user, setUser] = useState<any>(null);
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    // ログイン状態の取得
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      // タスクを読み込む
      if (currentUser) {
        loadTasks(currentUser.uid);
      }
    });

    return () => unsubscribe();
  }, []);

  // Firestore からユーザーのタスクを取得
  const loadTasks = async (uid: string) => {
    try {
      const taskSnapshot = await getDocs(collection(db, "users", uid, "tasks"));
      const taskList: Task[] = taskSnapshot.docs.map((doc) => doc.data() as Task);
      setTasks(taskList);
    } catch (error) {
      console.error("タスク取得エラー:", error);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>読み込み中またはログインしてください...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8">
        <h1 className="text-2xl font-bold mb-4">
          こんにちは、{user.email} さん！
        </h1>

        <p className="text-lg mb-6">
          🎯 現在のポイント：
          <span className="font-semibold text-blue-600">
            {tasks.reduce((sum, t) => sum + t.point, 0)} act
          </span>
        </p>

        <h2 className="text-xl font-semibold mb-2">📝 タスク履歴</h2>
        <ul className="mb-6">
          {tasks.length === 0 ? (
            <p className="text-sm text-gray-500">タスクがまだありません</p>
          ) : (
            tasks.map((task, index) => (
              <li key={index} className="flex justify-between border-b py-2 text-sm">
                <span>{task.title}</span>
                <span>+{task.point} pt</span>
              </li>
            ))
          )}
        </ul>

        <h2 className="text-xl font-semibold mb-2">🎉 イベント参加履歴</h2>
        
      </div>
    </div>
  );
}
