import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiLogOut } from "react-icons/fi";
import logo from "../assets/logo.png";
import { useAuth } from "./AuthProvider"; // pages/ 配下想定

const ADMIN_EMAILS = ["admin@mibase.jp"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const loc = useLocation();

  // ルートが変わったらモバイルメニューを自動で閉じる
  // （戻る/進むでも閉じるよう location を依存に）
  React.useEffect(() => setMenuOpen(false), [loc.pathname]);

  const linkBase =
    "transition-colors text-sm font-medium hover:text-green-800";
  const navLink = ({ isActive }: { isActive: boolean }) =>
    `${linkBase} ${isActive ? "text-green-800 underline underline-offset-4" : "text-black"}`;

  const handleLogout = async () => {
    try { await logout(); } catch { /* noop */ }
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
      <div className="flex items-center justify-between px-6 py-3 md:px-8">
        {/* ロゴ */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="MiBase ロゴ" className="h-8 w-auto" />
          <span className="text-2xl font-semibold text-black">MiBase</span>
        </Link>

        {/* PCメニュー */}
        <nav className="hidden items-center gap-8 text-black md:flex">
          <NavLink to="/event" className={navLink}>掲示板</NavLink>
          <NavLink to="/dormitory" className={navLink}>使い方</NavLink>
          <NavLink to="/task" className={navLink}>タスク</NavLink>
          {/* 管理者のみに表示 */}
          {user?.email === "admin@mibase.jp" && (
            <NavLink to="/admin/redeem" className={navLink}>確認</NavLink>
          )}

          {user && (
            <>
              <NavLink to="/coupons" className={navLink}>クーポン</NavLink>
              <NavLink to="/my-coupons" className={navLink}>マイクーポン</NavLink>
              <NavLink to="/my-tasks" className={navLink}>マイタスク</NavLink>
              <NavLink to="/mypage" className={navLink}>マイページ</NavLink>
              {ADMIN_EMAILS.includes(user.email || "") && (
                <>
                  <NavLink to="/admin/new-coupon" className={navLink}>クーポン作成</NavLink>
                </>
              )}
            </>
          )}
        </nav>

        {/* 右側（ログイン/ログアウト） */}
        <div className="hidden items-center gap-4 md:flex">
          {user ? (
            <>
              <span className="max-w-[180px] truncate text-xs text-gray-600">
                {user.email}
              </span>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50"
                title="ログアウト"
              >
                <FiLogOut />
                ログアウト
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="text-base font-medium text-blue-600 hover:underline"
            >
              ログイン
            </Link>
          )}
        </div>

        {/* ハンバーガー（スマホ） */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="メニューを開閉"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* モバイルメニュー */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="space-y-3 border-t bg-white px-6 py-4 text-sm font-medium text-black md:hidden"
        >
          <Link to="/event" className="block">掲示板</Link>
          <Link to="/dormitory" className="block">使い方</Link>
          <Link to="/task" className="block">タスク</Link>
          {/* 管理者のみに表示 */}
          {user?.email === "admin@mibase.jp" && (
            <Link to="/admin/redeem" className="block">Redeem</Link>
          )}

          {user ? (
            <>
              <Link to="/coupons" className="block">クーポン</Link>
              <Link to="/my-coupons" className="block">マイクーポン</Link>
              <Link to="/my-tasks" className="block">マイタスク</Link>
              <Link to="/mypage" className="block">マイページ</Link>
              {ADMIN_EMAILS.includes(user.email || "") && (
                <Link to="/admin/new-coupon" className="block">クーポン作成</Link>
              )}
              <button
                onClick={handleLogout}
                className="block w-full text-left text-red-600"
              >
                ログアウト
              </button>
            </>
          ) : (
            <Link to="/login" className="block text-blue-600">
              ログイン
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
