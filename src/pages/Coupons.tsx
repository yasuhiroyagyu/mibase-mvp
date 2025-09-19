import { useEffect, useState } from "react";
import { collection, getDocs, query, where, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "./AuthProvider";
import { nanoid } from "nanoid";

type Coupon = { 
  id: string; 
  title: string; 
  description?: string; 
  vendorId: string; 
  amount: number;   // 金額
  unit: 'act' | 'PERCENT';  // 単位
  status: 'active';
  imageUrl?: string;
  expiresAt: any;  // 有効期限
};
export default function Coupons() {
  const { user } = useAuth();
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<string|null>(null);

  useEffect(() => {
    (async () => {
      console.log("Fetching coupons...");
      try {
        const qy = query(collection(db, "coupons"), where("status","==","active"));
        console.log("Query created");
        const snap = await getDocs(qy);
        console.log("Total documents found:", snap.size);
        console.log("Raw documents:", snap.docs.map(d => ({ id: d.id, ...d.data() })));
        const results = snap.docs.map(d => {
          const data = d.data() as any;
          console.log("Document data:", data);
          return { id:d.id, ...data };
        });
        console.log("Processed results:", JSON.stringify(results, null, 2));
        setCoupons(results);
      } catch (error) {
        console.error("Error fetching coupons:", error);
      }
      setLoading(false);
    })();
  }, []);

  const claim = async (c: Coupon) => {
    if (!user) return;
    setMsg(null);
    // TODO: クライアント側の残高チェック（act合計）を入れると親切
    const code = nanoid(8).toUpperCase();
    const qrPayload = `MIBASE:COUPON:${code}`;

    // 1) couponClaims を作成
    const claimRef = await addDoc(collection(db, "couponClaims"), {
      couponId: c.id,
      vendorId: c.vendorId,
      userId: user.uid,
      code, qrPayload,
      redeemed: false,
      redeemedAt: null,
      amount: c.amount,
      unit: c.unit,
      createdAt: serverTimestamp(),
    });

    // 2) actTransactions に支払いを追加（マイナス）
    await addDoc(collection(db, "actTransactions"), {
      userId: user.uid,
      type: "spend",
      amount: -Math.abs(c.amount),
      reason: `coupon:${claimRef.id}`,
      refId: claimRef.id,
      createdAt: serverTimestamp(),
      createdBy: user.uid,
    });

    setMsg("クーポンを取得しました。マイクーポンからQRを表示できます。");
  };

  if (loading) return <div className="p-4">読み込み中…</div>;
  return (
    <div className="p-4 space-y-3">
      <h1 className="text-xl font-bold">クーポン</h1>
      {msg && <div className="rounded-lg border p-3 text-sm">{msg}</div>}
      {coupons.map(c => (
        <div key={c.id} className="rounded-2xl border p-4 shadow-sm">
          <div className="mb-4">
            {c.imageUrl && (
              <img 
                src={c.imageUrl.startsWith("/") ? c.imageUrl : "/images/fallback.png"}
                alt={c.title} 
                className="w-full h-48 object-cover rounded-lg"
                onError={(e) => {
                  console.error('Image load error:', c.imageUrl);
                  e.currentTarget.src = "/images/fallback.png";
                }}
              />
            )}
          </div>
          <div className="text-lg font-semibold">{c.title}</div>
          {c.description && <div className="text-sm text-gray-600">{c.description}</div>}
          <div className="mt-2 text-sm">
            必要: <b>{c.amount} act</b> ／ 
            期限: {new Date(c.expiresAt.seconds*1000).toLocaleDateString()}
          </div>
          <button onClick={() => claim(c)} className="mt-3 rounded-xl bg-gray-900 px-4 py-2 text-white">交換する</button>
        </div>
      ))}
    </div>
  );
}
