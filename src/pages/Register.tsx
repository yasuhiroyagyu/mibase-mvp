import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";

// ✅ スマホ最適化版 Register.tsx（1画面・ミニマル＆モバイル属性入り）
// - displayName / email / password / confirm / university / grade / agree（Notionリンク）
// - Googleで続行（任意）
// - serverTimestamp() / updateProfile()
// - 成功後に /onboarding へ遷移

export default function Register() {
  const nav = useNavigate();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [university, setUniversity] = useState("筑波大学");
  const [grade, setGrade] = useState("B2（学部2年）");
  const [agree, setAgree] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const canSubmit = displayName.trim() && validEmail && password.length >= 8 && password === confirm && agree;

  async function handleRegister(e?: React.FormEvent) {
    e?.preventDefault();
    setErr(null);
    if (!canSubmit) { setErr("未入力または形式に誤りがあります。内容を確認してください。"); return; }
    try {
      setLoading(true);
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, { displayName });
      }
      await setDoc(doc(db, "users", cred.user.uid), {
        uid: cred.user.uid,
        displayName,
        email: (cred.user.email || "").toLowerCase(),
        university,
        grade,
        role: "user",
        createdAt: serverTimestamp(),
      });
      nav("/task"); // 登録後に /task へ遷移
    } catch (e: any) {
      const code = e?.code || "";
      if (code === "auth/email-already-in-use") setErr("このメールは既に登録されています。");
      else if (code === "auth/weak-password") setErr("パスワードが弱すぎます（8文字以上推奨）。");
      else if (code === "auth/invalid-email") setErr("メールアドレスの形式が正しくありません。");
      else setErr("登録に成功しました、実際にタスクをやってみましょう！");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setErr(null);
    try {
      setLoading(true);
      const provider = new GoogleAuthProvider();
      const res = await signInWithPopup(auth, provider);
      await setDoc(doc(db, "users", res.user.uid), {
        uid: res.user.uid,
        displayName: res.user.displayName || "",
        email: (res.user.email || "").toLowerCase(),
        university,
        grade,
        role: "user",
        createdAt: serverTimestamp(),
      }, { merge: true });
      nav("/task"); // Google登録後も /task へ遷移
    } catch (e) {
      setErr("Googleログインに失敗しました。設定を確認してください。");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[100dvh] bg-gradient-to-b from-white to-gray-50">
      <div className="mx-auto w-full max-w-md px-4 py-6 sm:p-6">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-extrabold tracking-tight">MiBase</h1>
          <p className="mt-1 text-sm text-gray-600">1分で登録完了。actを貯めよう。</p>
        </div>

        <form onSubmit={handleRegister} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-800">名前（表示名）</label>
            <input
              className="w-full rounded-xl border border-gray-300 p-3 text-base focus:border-gray-900 focus:outline-none"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="山田 太郎"
              autoComplete="name"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-800">メールアドレス</label>
            <input
              type="email"
              inputMode="email"
              autoCapitalize="none"
              autoCorrect="off"
              autoComplete="email"
              className="w-full rounded-xl border border-gray-300 p-3 text-base focus:border-gray-900 focus:outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
            {!validEmail && email && (
              <p className="mt-1 text-xs text-red-600">メール形式を確認してください。</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-800">パスワード</label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                autoComplete="new-password"
                autoCapitalize="none"
                className="w-full rounded-xl border border-gray-300 p-3 pr-12 text-base focus:border-gray-900 focus:outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="8文字以上（数字/記号/大文字で強化）"
              />
              <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs text-gray-600 hover:bg-gray-100">
                {showPw ? "隠す" : "表示"}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-800">パスワード（確認）</label>
            <input
              type="password"
              autoComplete="new-password"
              className="w-full rounded-xl border border-gray-300 p-3 text-base focus:border-gray-900 focus:outline-none"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
            {confirm && confirm !== password && (
              <p className="mt-1 text-xs text-red-600">確認用パスワードが一致しません。</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-800">大学</label>
              <input
                className="w-full rounded-xl border border-gray-300 p-3 text-base focus:border-gray-900 focus:outline-none"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                placeholder="筑波大学"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-800">学年</label>
              <select
                className="w-full rounded-xl border border-gray-300 p-3 text-base focus:border-gray-900 focus:outline-none"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
              >
                {["B1（学部1年）","B2（学部2年）","B3","B4","M1（修士1年）","M2","D"].map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-2 flex items-start gap-3">
            <input
              id="agree"
              type="checkbox"
              className="mt-1 h-5 w-5"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <label htmlFor="agree" className="text-sm leading-6">
              私は{" "}
              <a
                href="https://tabby-quit-71f.notion.site/ebd/246092e3179980918ebbc4d59492985a"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-blue-500 transition"
              >
                利用規約
              </a>
              {" "}と{" "}
              <a
                href="https://tabby-quit-71f.notion.site/ebd/245092e317998076b652c6caf07384e0"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-blue-500 transition"
              >
                プライバシーポリシー
              </a>
              {" "}に同意します。
            </label>
          </div>

          {/* ボタン群：モバイルは縦積み */}
          <div className="flex flex-col gap-3 pt-2 md:flex-row">
            <button
              type="button"
              onClick={handleGoogle}
              disabled={loading}
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base font-semibold text-gray-800 shadow-sm hover:bg-gray-50 disabled:opacity-50"
            >
              Googleで続行
            </button>

            <button
              type="submit"
              disabled={!canSubmit || loading}
              className="w-full rounded-xl bg-gray-900 px-4 py-3 text-base font-semibold text-white shadow-sm hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "登録中…" : "メールで登録"}
            </button>
          </div>

          {err && (
            <div className="mt-2 rounded-lg border border-red-200 bg-red-50 p-2 text-sm text-red-700">{err}</div>
          )}
        </form>

        <div className="mt-6 text-center text-xs text-gray-500">
          reCAPTCHAは未実装（MVP）。スパムが増えたら追加しましょう。
        </div>
      </div>
    </div>
  );
}
