import { useState } from "react";
import { signInWithEmailAndPassword, sendPasswordResetEmail, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/mypage"); // ← ここはプロジェクトの遷移先に合わせて
    } catch (err: any) {
      switch (err?.code) {
        case "auth/user-not-found":
          setError("登録されていないメールアドレスです。");
          break;
        case "auth/wrong-password":
        case "auth/invalid-credential":
          setError("メールアドレスまたはパスワードが正しくありません。");
          break;
        case "auth/too-many-requests":
          setError("試行回数が多すぎます。しばらくしてからお試しください。");
          break;
        default:
          setError("ログインに失敗しました。時間をおいて再度お試しください。");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (!email) { setError("パスワード再設定にはメールアドレスを入力してください。"); return; }
    try {
      setError("");
      await sendPasswordResetEmail(auth, email);
      setError("パスワード再設定メールを送信しました。メールボックスを確認してください。");
    } catch {
      setError("再設定メールの送信に失敗しました。メールアドレスをご確認ください。");
    }
  };

  const handleGoogle = async () => {
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate("/mypage");
    } catch {
      setError("Googleでのログインに失敗しました。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6">ログイン</h2>

        {error && (
          <div className="bg-red-50 text-red-700 border border-red-200 p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">メールアドレス</label>
            <input
              type="email"
              inputMode="email"
              autoCapitalize="none"
              autoCorrect="off"
              autoComplete="email"
              className="w-full border border-gray-300 px-4 py-3 rounded text-base focus:border-gray-900 focus:outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">パスワード</label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                autoComplete="current-password"
                className="w-full border border-gray-300 px-4 py-3 pr-12 rounded text-base focus:border-gray-900 focus:outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                placeholder="パスワード"
              />
              <button
                type="button"
                onClick={() => setShowPw(v => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xs px-2 py-1 rounded hover:bg-gray-100"
              >
                {showPw ? "隠す" : "表示"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gray-900 text-white py-3 rounded-xl font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "ログイン中..." : "ログイン"}
          </button>
        </form>

        {/* 追加アクション */}
        <div className="mt-3 flex items-center justify-between text-sm">
          <button onClick={handleReset} className="text-blue-600 hover:underline">パスワードをお忘れですか？</button>
          <Link to="/register" className="text-gray-600 hover:underline">新規登録</Link>
        </div>

        {/* ソーシャルログイン（任意） */}
        <div className="mt-6">
          <button
            type="button"
            onClick={handleGoogle}
            disabled={loading}
            className="w-full border border-gray-300 bg-white text-gray-800 py-3 rounded-xl font-semibold hover:bg-gray-50 disabled:opacity-50"
          >
            Googleで続行
          </button>
          {/* Apple対応していればここに AppleLoginButton を並べる */}
        </div>
      </div>
    </div>
  );
}
　