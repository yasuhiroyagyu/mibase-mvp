// src/pages/ProtectedRoute.tsx
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-6 text-center">読み込み中...</div>;
  if (!user) return <Navigate to="/login" replace />;

  return <>{children}</>;
}
