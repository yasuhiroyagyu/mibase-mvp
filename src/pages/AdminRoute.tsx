// src/pages/AdminRoute.tsx
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

// MVPではメールで判定（本番はFirebaseのカスタムクレームで）
const ADMIN_EMAILS = ["admin@mibase.jp"];

export default function AdminRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-6 text-center">読み込み中...</div>;
  if (!user || !ADMIN_EMAILS.includes(user.email || "")) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
