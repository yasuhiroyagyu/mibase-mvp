// src/pages/MyTasks.tsx
import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import type { Timestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "./AuthProvider";
import { Link } from "react-router-dom";

type TaskItem = {
  id: string;
  taskId?: string;
  title: string;
  status: "申請中" | "承認済み" | "否認" | "完了" | string;
  points?: number;              // 付与予定/付与済み act
  note?: string;                // 運営メモなど（任意）
  createdAt?: Timestamp | Date; // 申請日時
  updatedAt?: Timestamp | Date; // ステータス更新日時
};

function formatDate(d?: Timestamp | Date) {
  if (!d) return "-";
  const date = d instanceof Date ? d : d.toDate?.() || new Date(d as any);
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    "申請中": "bg-amber-100 text-amber-800 border-amber-200",
    "承認済み": "bg-emerald-100 text-emerald-800 border-emerald-200",
    "完了": "bg-blue-100 text-blue-800 border-blue-200",
    "否認": "bg-rose-100 text-rose-800 border-rose-200",
  };
  const cls = map[status] || "bg-gray-100 text-gray-800 border-gray-200";
  return <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${cls}`}>{status}</span>;
}

export default function MyTasks() {
  const { user, loading } = useAuth();
  const [items, setItems] = useState<TaskItem[]>([]);
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    if (loading) return;               // 認証待ち
    if (!user) { setItems([]); setBusy(false); return; }

    const qy = query(
      collection(db, "userTasks", user.uid, "applied"),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(qy, (snap) => {
      const rows: TaskItem[] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
      setItems(rows);
      setBusy(false);
    }, () => setBusy(false));

    return () => unsub();
  }, [user, loading]);

  const totals = useMemo(() => {
    const sum = items.reduce((acc, it) => acc + (Number(it.points) || 0), 0);
    const pending = items.filter((it) => it.status === "申請中").length;
    const approved = items.filter((it) => it.status === "承認済み" || it.status === "完了").length;
    return { sum, pending, approved };
  }, [items]);

  if (loading || busy) {
    return <div className="p-6 text-center text-gray-600">読み込み中…</div>;
  }
  if (!user) {
    return (
      <div className="p-6 text-center">
        <p className="mb-3">ログインが必要です。</p>
        <Link className="text-blue-600 underline" to="/login">ログインへ</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl p-4 sm:p-6">
      <h1 className="text-2xl font-bold">マイタスク</h1>
      <p className="mt-1 text-sm text-gray-600">公式LINEで申請いただいたタスクのステータス一覧です。</p>

      {/* サマリー */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-gray-200 bg-white p-4 text-center">
          <div className="text-xs text-gray-500">申請中</div>
          <div className="text-xl font-bold">{totals.pending}</div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 text-center">
          <div className="text-xs text-gray-500">承認/完了</div>
          <div className="text-xl font-bold">{totals.approved}</div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 text-center">
          <div className="text-xs text-gray-500">合計act</div>
          <div className="text-xl font-bold">{totals.sum}</div>
        </div>
      </div>

      {/* 一覧 */}
      {items.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed p-6 text-center text-gray-600">
          まだタスク申請がありません。<br />
          公式LINEから申請すると、ここに表示されます。
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {items.map((it) => (
            <div key={it.id} className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate text-lg font-semibold">{it.title || "（タイトル未設定）"}</div>
                  <div className="mt-1 text-sm text-gray-600">
                    申請ID: <span className="font-mono">{it.taskId || it.id}</span>
                  </div>
                </div>
                <StatusBadge status={it.status || "申請中"} />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                <div>
                  <div className="text-xs text-gray-500">申請日時</div>
                  <div className="font-medium">{formatDate(it.createdAt)}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">更新日時</div>
                  <div className="font-medium">{formatDate(it.updatedAt)}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">act（予定/付与）</div>
                  <div className="font-medium">{Number(it.points || 0)}</div>
                </div>
                <div className="sm:col-span-1 col-span-2">
                  <div className="text-xs text-gray-500">メモ</div>
                  <div className="truncate">{it.note || "-"}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 参考：LINE誘導（任意でURLに差し替え） */}
      <div className="mt-6 text-center text-sm">
        申請/修正は公式LINEへ：{" "}
        <a href="https://lin.ee/tV4mStH" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
          公式LINEを開く
        </a>
      </div>
    </div>
  );
}
