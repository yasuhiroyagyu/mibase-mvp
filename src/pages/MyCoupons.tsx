import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "./AuthProvider";
import { QRCodeCanvas } from "qrcode.react";


export default function MyCoupons() {
  const { user } = useAuth();
  const [claims, setClaims] = useState<any[]>([]);
  useEffect(() => {
    if (!user) return;
    const qy = query(collection(db, "couponClaims"), where("userId","==",user.uid));
    return onSnapshot(qy, (snap) => setClaims(snap.docs.map(d => ({ id:d.id, ...(d.data() as any) }))));
  }, [user]);

  if (!user) return <div className="p-4">ログインしてください</div>;
  return (
    <div className="p-4 space-y-3">
      <h1 className="text-xl font-bold">マイクーポン</h1>
      {claims.map(cl => (
        <div key={cl.id} className="rounded-2xl border p-4 shadow-sm">
          <div className="text-sm text-gray-600">コード: {cl.code}</div>
          <div className="mt-2"><QRCodeCanvas value={cl.qrPayload} size={128} /></div>
          <div className={`mt-2 text-sm ${cl.redeemed ? "text-green-700" : "text-orange-700"}`}>
            {cl.redeemed ? "使用済み" : "未使用"}
          </div>
        </div>
      ))}
    </div>
  );
}
