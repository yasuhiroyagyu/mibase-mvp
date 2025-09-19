// アイコン画像のimport
import FaUserPlus from "../assets/FaUserPlus.jpg";
import FaTasks from "../assets/Fatasks.jpg";
import FaCoins from "../assets/Facoins.jpg";
import FaHome from "../assets/FaHome.jpg";
import FaHandshake from "../assets/FaHandshake.jpg";

// framer-motionのimport
import { motion } from "framer-motion";

export default function HowToUsePage() {
  const steps = [
    {
      title: "1. 会員登録しよう！",
      description: "学生は無料で会員登録が可能です。LINEやメールアドレスですぐ登録できます。",
      image: FaUserPlus,
    },
    {
      title: "2. タスクを選ぼう！",
      description: "SNSシェア・アンケート・短期インターンなど、好きなタスクを選べます。",
      image: FaTasks,
    },
    {
      title: "3. ポイントを貯めよう！",
      description: "タスクをこなすとポイントが貯まります。100act(アクト)=100円割引！",
      image: FaCoins,
    },
    {
      title: "4. 拠点を使おう！",
      description: "act(アクト)を使ってMiBaseの拠点に宿泊できます。イベントにも参加しよう！",
      image: FaHome,
    },
    {
      title: "5. 企業とつながろう！",
      description: "タスク実績がプロフィールに記録され、企業からスカウトが届くことも！",
      image: FaHandshake,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <h1 className="text-3xl font-bold text-center mb-12">MiBaseの使い方</h1>

      <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-2">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg transition"
          >
            <img
              src={step.image}
              alt={step.title}
              className="w-16 h-16 mb-4 object-contain"
            />
            <h2 className="text-xl font-semibold mb-2">{step.title}</h2>
            <p className="text-gray-700">{step.description}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <a
          href="/register"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold px-6 py-3 rounded-full"
        >
          今すぐ無料登録
        </a>
      </div>
    </div>
  );
}
