import { useState, useEffect } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Mypage from "./pages/Mypage";
import Task from "./pages/Task";
import Dormitory from "./pages/Dormitory";
import Event from "./pages/Event";
import IndexPage from "./pages/Index"; // ← 名前を変更
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "./firebase";
import Navbar from './pages/Navbar'; 
import Footer from './pages/Footer'; 
import ProtectedRoute from "./pages/ProtectedRoute";
import AdminRoute from "./pages/AdminRoute";
import Coupons from "./pages/Coupons";
import MyCoupons from "./pages/MyCoupons";
import AdminRedeem from "./pages/AdminRedeem";
import AdminNewCoupon from "./pages/AdminNewCoupon";
import MyTasks from "./pages/MyTasks";

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Firebase認証の状態監視
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      console.log("ログイン状態：", user);
    });

    return () => unsubscribe(); // クリーンアップ
  }, []);

  return (
    <BrowserRouter>
      {/* ✅ Navbarをここに追加 */}
      <Navbar />

      {/* ログイン状態の表示（任意） */}
      <div className="p-2 text-sm text-gray-600">
        {currentUser ? (
          <p>ログイン中：{currentUser.email}</p>
        ) : (
          <p>ログインしていません</p>
        )}
      </div>

      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route path="/register" element={<Register />} />
        <Route 
          path="/admin/new-coupon" 
          element={
            <AdminRoute>
              <AdminNewCoupon />
            </AdminRoute>
          } 
        />
        <Route path="/login" element={<Login />} />
        <Route path="/task" element={<Task />} />
        <Route path="/dormitory" element={<Dormitory />} />
        <Route path="/event" element={<Event />} />
        <Route path="/mypage" element={<ProtectedRoute><Mypage /></ProtectedRoute>} />
        <Route path="/coupons" element={<ProtectedRoute><Coupons /></ProtectedRoute>} />
        <Route path="/my-coupons" element={<ProtectedRoute><MyCoupons /></ProtectedRoute>} />
        <Route path="/admin/redeem" element={<AdminRoute><AdminRedeem /></AdminRoute>} />
        <Route path="/my-tasks" element={<ProtectedRoute><MyTasks /></ProtectedRoute>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
