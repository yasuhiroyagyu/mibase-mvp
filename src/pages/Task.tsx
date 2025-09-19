import { useEffect, useState } from "react";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { db, auth } from "../firebase";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

type Task = {
  id: string;
  title: string;
  description: string;
  points: number;
  deadline: string; // "YYYY/MM/DD"
  image: string;
};

const tasks: Task[] = [
  {
    id: "event-task-20250910",
    title: "9/10(水) みん就-IT Job Festa Live Premium-",
    description: "27卒向け。9:00~18:10 オンライン開催。1社以上参加必須。画面OFF可。詳細: https://www.nikki.ne.jp/event/20250910132/",
    points: 2000,
    deadline: "2025/09/10",
    image: logo,
  },
  {
    id: "event-task-20250913",
    title: "9/13(土) ブンナビ2027",
    description: "27,28,29卒向け。12:00-16:30 東京都立産業貿易センター浜松町館2階展示室。詳細: https://bunnabi.jp/2027/sem_detail.php?sno=741",
    points: 3000,
    deadline: "2025/09/13",
    image: logo,
  },
  {
    id: "event-task-20250920-beyond",
    title: "9/20(土) BEYOND FESTIVAL 2025",
    description: "27卒向け。12:00~19:00 サンライズビル東京（日本橋）。詳細: https://service.beyond-cafe.com/b-festival/lp74/",
    points: 3000,
    deadline: "2025/09/20",
    image: logo,
  },
  {
    id: "event-task-20250920-minshu",
    title: "9/20(土) みん就-IT Job Festa in 東京-",
    description: "27卒向け。11:00~17:30 ベルサール渋谷ガーデン。1社以上参加必須。詳細: https://www.nikki.ne.jp/event/20250920132/",
    points: 1000,
    deadline: "2025/09/20",
    image: logo,
  },
  {
    id: "event-task-20250921-minshu",
    title: "9/21(日) みん就-フォーラム in 東京-",
    description: "27卒向け。11:00~17:30 ベルサール渋谷ガーデン。1社以上参加必須。詳細: https://www.nikki.ne.jp/event/20250921132/",
    points: 1000,
    deadline: "2025/09/21",
    image: logo,
  },
  {
    id: "event-task-20250929-shachou",
    title: "9/29(月) 社長メシ",
    description: "27卒向け。新規8,000円/2回目以降6,000円。詳細: https://shukatsu-meshi.hp.peraichi.com/linegivez",
    points: 2000,
    deadline: "2025/09/29",
    image: logo,
  },
];

// 公式LINEのURL（実URLに差し替えてOK）
const LINE_URL = "https://lin.ee/tV4mStH";

export default function TaskListPage() {
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => setCurrentUser(user));
    return () => unsubscribe();
  }, []);

  const handleJoin = async (task: Task) => {
    if (!currentUser) {
      alert("ログインが必要です");
      return;
    }
    try {
      // /userTasks/{uid}/applied/{taskId}
      const ref = doc(db, "userTasks", currentUser.uid, "applied", task.id);
      await setDoc(
        ref,
        {
          userId: currentUser.uid,
          taskId: task.id,
          title: task.title,
          points: task.points,
          deadline: new Date(task.deadline),
          appliedAt: serverTimestamp(),
          status: "申請中",
        },
        { merge: true }
      );
      alert("申請を登録しました！マイタスクで確認できます。");
    } catch (e: any) {
      console.error("タスク保存エラー:", e);
      // 権限ルールで write が弾かれる運用（運営が手動登録）の場合のガイド
      if (e?.code === "permission-denied") {
        alert(
          "申請は公式LINEで受け付けています。LINEから「タスク名」「実施日時」の送信をお願いします。運営が確認後、マイタスクに反映します。"
        );
        window.open(LINE_URL, "_blank", "noopener,noreferrer");
      } else {
        alert("保存に失敗しました。時間をおいて再度お試しください。");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <h1 className="text-3xl font-bold text-center mb-4">MiBase タスク一覧</h1>

      {/* ▼ タスクの流れ（How it works） */}
      <div className="mx-auto mb-10 max-w-5xl">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-6">
          <h2 className="mb-3 text-lg font-semibold">タスクの流れ</h2>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <li className="rounded-xl border p-3 bg-gray-50">
              <div className="text-xs text-gray-500">STEP 1</div>
              <div className="font-semibold">このページで内容を確認</div>
              <p className="mt-1 text-sm text-gray-600">条件・ポイント・締切をチェック。</p>
            </li>
            <li className="rounded-xl border p-3 bg-gray-50">
              <div className="text-xs text-gray-500">STEP 2</div>
              <div className="font-semibold">実施＆申請</div>
              <p className="mt-1 text-sm text-gray-600">
                「今すぐ参加」を押す（権限で弾かれる場合は{" "}
                <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
                  公式LINE
                </a>
                で申請）。
              </p>
            </li>
            <li className="rounded-xl border p-3 bg-gray-50">
              <div className="text-xs text-gray-500">STEP 3</div>
              <div className="font-semibold">運営が確認</div>
              <p className="mt-1 text-sm text-gray-600">
                不備がなければ承認。進捗は{" "}
                <Link to="/my-tasks" className="underline text-blue-600">
                  マイタスク
                </Link>
                で確認できます。
              </p>
            </li>
            <li className="rounded-xl border p-3 bg-gray-50">
              <div className="text-xs text-gray-500">STEP 4</div>
              <div className="font-semibold">actを付与</div>
              <p className="mt-1 text-sm text-gray-600">承認後にポイント（act）を反映します。</p>
            </li>
          </ol>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              to="/my-tasks"
              className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
            >
              マイタスクを開く
            </Link>
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border px-4 py-2 text-sm font-semibold hover:bg-gray-50"
            >
              公式LINEで申請する
            </a>
          </div>
        </div>
      </div>

      {/* ▼ タスクカード */}
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex flex-col rounded-xl bg-white p-4 shadow-md transition hover:shadow-lg"
          >
            <img src={task.image} alt={task.title} className="mb-4 h-40 rounded-md object-cover" />
            <h2 className="text-xl font-semibold">{task.title}</h2>
            <p className="flex-grow text-sm text-gray-600">{task.description}</p>
            <div className="mt-4 text-sm text-gray-700">
              <p>
                🎯 ポイント：<strong>{task.points} act</strong>
              </p>
              <p>📅 締切：{task.deadline}</p>
            </div>
            <button
              onClick={() => handleJoin(task)}
              className="mt-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              今すぐ参加
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
