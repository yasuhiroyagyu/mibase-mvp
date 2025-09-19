import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebase";
import yosukeImage from '../assets/yosuke.jpg';

export default function AdminNewCoupon() {
  const [vendorName, setVendorName] = useState("特急中華そば洋介");
  const [title, setTitle] = useState("味玉トッピング無料");
  const [amount, setAmount] = useState(100);   // 必要なact数
  const [unit, setUnit] = useState<"act" | "PERCENT">("act");
  const [days, setDays] = useState(30);        // 今日から何日有効か
  const [limitPerUser, setLimitPerUser] = useState<number | "">(1);
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const create = async () => {
    setMsg(null);
    if (!auth.currentUser) { setMsg("管理者でログインしてください"); return; }

    try {
      setLoading(true);

      // 1) vendors に最小フィールドで作成（※同名重複はMVPでは許容）
      const vRef = await addDoc(collection(db, "vendors"), {
        name: vendorName,
        active: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      // 2) 有効期限（expiresAt）をDate型で作成
      const now = new Date();
      const expiresAt = new Date(now);
      expiresAt.setDate(now.getDate() + Number(days));

      console.log("Creating coupon with data:", {
        title,
        description: "ラーメン1杯注文につき味玉1個無料",
        amount,
        unit: "act",
        imageUrl: yosukeImage,
        expiresAt,
        status: "active"
      });

      // 3) ルール準拠のフィールドだけを送る
      await addDoc(collection(db, "coupons"), {
        vendorId: vRef.id,                 // string
        title,                              // string
        description: "ラーメン1杯注文につき味玉1個無料",  // 説明文
        amount: Number(amount),             // number >= 0
        unit: "act",                        // 'act' for points
        imageUrl: yosukeImage,              // Viteが自動的にハッシュ付きのパスに変換
        expiresAt,                          // Date object for expiration
        status: "active",                   // status field for filtering
        limitPerUser: limitPerUser === "" ? null : Number(limitPerUser), // int|null
        createdAt: serverTimestamp(),       // timestamp
        updatedAt: serverTimestamp(),       // timestamp
      }).then(docRef => {
        setMsg(`クーポンを作成しました（ID: ${docRef.id}）。/coupons に表示されます。`);
      });
    } catch (e: any) {
      console.error(e);
      setMsg("作成に失敗: " + (e.code || "") + " " + (e.message || ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg p-6 space-y-4">
      <h1 className="text-xl font-bold">クーポン作成（管理）</h1>

      <input className="w-full border rounded p-2"
        value={vendorName} onChange={e=>setVendorName(e.target.value)} placeholder="店舗名" />

      <input className="w-full border rounded p-2"
        value={title} onChange={e=>setTitle(e.target.value)} placeholder="タイトル（例：味玉無料）" />

      <div className="flex gap-3">
        <input className="w-1/2 border rounded p-2" type="number"
          value={amount} onChange={e=>setAmount(Number(e.target.value))}
          placeholder="割引額/率（例：100 or 10）" />
        <select className="w-1/2 border rounded p-2"
          value={unit} onChange={e=>setUnit(e.target.value as "act"|"PERCENT")}>
          <option value="act">act（ポイント）</option>
          <option value="PERCENT">PERCENT（％引き）</option>
        </select>
      </div>

      <div className="flex gap-3">
        <input className="w-1/2 border rounded p-2" type="number"
          value={days} onChange={e=>setDays(Number(e.target.value))}
          placeholder="有効日数（例：30）" />
        <input className="w-1/2 border rounded p-2" type="number"
          value={limitPerUser === null ? "" : limitPerUser}
          onChange={e=>setLimitPerUser(e.target.value === "" ? "" : Number(e.target.value))}
          placeholder="1人あたり上限（空欄可）" />
      </div>

      <button onClick={create} disabled={loading}
        className="w-full rounded bg-gray-900 text-white py-3">
        {loading ? "作成中…" : "クーポンを作成"}
      </button>

      {msg && <div className="text-sm mt-2">{msg}</div>}
    </div>
  );
}
