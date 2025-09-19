import { useState } from 'react';
import AdminRoute from './AdminRoute';
import { collection, getDocs, query, where, updateDoc, doc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

export default function AdminRedeem() {
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!code) {
      setMessage('コードを入力してください');
      return;
    }
    setLoading(true);
    setMessage('');

    try {
      const claimsRef = collection(db, 'couponClaims');
      const q = query(claimsRef, where("code", "==", code.trim().toUpperCase()));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setMessage('無効なコードです');
        setLoading(false);
        return;
      }

      const claim = querySnapshot.docs[0];
      if (claim.data().redeemed) {
        setMessage('このクーポンは既に使用済みです');
        setLoading(false);
        return;
      }

      await updateDoc(doc(db, 'couponClaims', claim.id), {
        redeemed: true,
        redeemedAt: serverTimestamp()
      });

      setMessage('クーポンを使用しました！');
    } catch (error) {
      console.error('Error:', error);
      setMessage('エラーが発生しました');
    }
    setLoading(false);
  };

  return (
    <AdminRoute>
      <div className="container mx-auto p-4 max-w-md">
        <h1 className="text-2xl font-bold mb-4">クーポン使用</h1>
        
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="クーポンコードを入力"
            className="w-full p-2 border rounded"
            disabled={loading}
          />
          <button
            onClick={handleVerify}
            className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
            disabled={loading}
          >
            {loading ? '処理中...' : '使用'}
          </button>
        </div>

        {message && (
          <div className={`mt-4 p-4 rounded-lg ${
            message.includes('エラー') || message.includes('無効') || message.includes('使用済み')
              ? 'bg-red-100 text-red-700'
              : 'bg-green-100 text-green-700'
          }`}>
            <p>{message}</p>
          </div>
        )}
      </div>
    </AdminRoute>
  );
}
