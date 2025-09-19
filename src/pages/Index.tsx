import heroImage from "../assets/under.jpg";
import featureImage from "../assets/service.jpg";
import pointImage from "../assets/image.jpg";
import internshipImage from "../assets/gurafu.jpg";
import registerImage from "../assets/girl.jpg";
import "../index.css";
import { motion, useAnimation, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

/**
 * ------------------------------------------------------
 *  MiBase Home / Index — 2025-09 refresh (企業還元×学生還元 推し)
 *  変更点：
 *   - 「企業が選べる学生還元」セクションを新設（交通費/宿泊/ロゴ水/将来プレート）
 *   - 企業CSR×学内ブランディング（ロゴ入りウォーター）を強調
 *   - 将来の家（拠点）完成時に協賛プレートへ社名掲出の予告セクション追加
 *   - 文言の簡潔化・a11y/パフォーマンス改善
 *   - SectionTitleをReactNode対応（as unknown as string を撤廃）
 * ------------------------------------------------------
 */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Stagger = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    transition={{ staggerChildren: 0.08 }}
  >
    {children}
  </motion.div>
);

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-white/90">
      <div className="text-2xl font-extrabold md:text-3xl" aria-label={value}>
        {value}
      </div>
      <div className="text-xs md:text-sm opacity-80">{label}</div>
    </div>
  );
}

function Feature({
  icon,
  title,
  children,
  tone,
}: {
  icon: string;
  title: string | ReactNode;
  children: React.ReactNode;
  tone: "a" | "b" | "c";
}) {
  const tones: Record<string, string> = {
    a: "from-[#5a602e] to-[#7b8743]",
    b: "from-[#9c894f] to-[#b8a25d]",
    c: "from-[#f3b43f] to-[#f5c96f]",
  };
  return (
    <motion.div
      variants={fadeUp}
      className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm"
    >
      <div
        className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${tones[tone]} text-white`}
        aria-hidden
      >
        {icon}
      </div>
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <p className="mt-1 text-sm leading-6 text-gray-700">{children}</p>
    </motion.div>
  );
}

function SectionTitle({
  kicker,
  title,
  center = false,
}: {
  kicker?: string;
  title: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`${center ? "text-center" : "text-left"}`}>
      {kicker && (
        <p className="text-xs font-semibold tracking-wider text-[#b58b36]">
          {kicker}
        </p>
      )}
      <h2 className="mt-1 text-3xl font-semibold text-[#5e3c1e] md:text-4xl">
        {title}
      </h2>
    </div>
  );
}

export default function Index() {
  const controls = useAnimation();
  const shouldReduceMotion = useReducedMotion();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  return (
    <main className="w-full overflow-x-hidden">
      {/* Hero */}
      <section
        className="full-bleed relative flex min-h-[88vh] items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
        aria-label="Hero"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-24 text-center">
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-balance text-4xl font-extrabold leading-tight text-white md:text-6xl"
          >
            地方学生だって
            <br className="hidden md:block" />
            東京で勝負できる。
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mx-auto mt-4 max-w-xl text-pretty text-sm text-white/90 md:text-base"
          >
            MiBaseは、<span className="font-semibold">イベント × 宿泊サポート × 企業接点</span>
            をひとつに。学生に還元される <strong>act</strong> を貯めて、東京での挑戦コストを限りなくゼロへ。
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 flex flex-col items-center justify-center gap-3 md:flex-row"
          >
            <Link
              to="/register"
              className="inline-flex w-full max-w-xs items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm hover:bg-white/90 md:w-auto"
              aria-label="今すぐ登録する"
            >
              今すぐ登録する
            </Link>
            <a
              href="#features"
              className="inline-flex w-full max-w-xs items-center justify-center rounded-full border border-white/30 bg-white/0 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/10 md:w-auto"
            >
              仕組みを見る
            </a>
          </motion.div>

          <div className="pointer-events-none mt-10 grid grid-cols-3 place-items-center gap-6 md:gap-10">
            <Stat value="3,500act" label="1泊に必要" />
            <Stat value="6ヶ月" label="actの有効期限" />
            <Stat value="+7,000act" label="3日インターン例" />
          </div>
        </div>
      </section>

      {/* What is MiBase */}
      <motion.section
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        className="bg-white px-4 py-16 text-center"
        aria-labelledby="what-is"
      >
        <motion.div variants={fadeUp}>
          <SectionTitle kicker="What is MiBase?" title="MiBaseって何？" center />
        </motion.div>
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-3 max-w-2xl text-pretty text-gray-600"
        >
          地方学生の <span className="font-semibold">移動・宿泊・情報格差</span> をまとめて解決。イベント参加を起点に、
          <strong>act（アクト）</strong> を中心とした還元の循環で、学生と企業が自然につながる仕組みです。
        </motion.p>
      </motion.section>

      {/* Features */}
      <section id="features" className="bg-[#f9f5e9] px-4 py-16" aria-label="主な機能">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 md:grid-cols-2">
          <Stagger>
            <Feature icon="🎪" title="学生がワクワクするイベント" tone="a">
              「タダ飯×就活」など、参加したくなる企画を多数開催。食と交流を通じて、
              <span className="font-semibold">本音で話せる</span>場をつくります。
            </Feature>
            <Feature icon="🎟️" title="actで宿泊サポート" tone="b">
              イベント参加やタスクで貯まるactで、東京滞在をサポート（1泊=3,500act）。
              <span className="font-semibold">挑戦コストを下げる</span>仕組みです。
            </Feature>
            <Feature icon="🤝" title="企業との新しい接点" tone="c">
              クーポン・タスク・座談会で企業と自然につながる。将来はスカウト／人材紹介にも拡張予定。
            </Feature>
          </Stagger>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:pl-6"
          >
            <img
              src={featureImage}
              alt="イベントの雰囲気（交流・食事の様子）"
              className="mx-auto w-full max-w-md rounded-xl shadow-lg"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      {/* 事業と仕組み（循環図） */}
      <section className="bg-[#fdf7e9] px-4 py-16" aria-label="事業と仕組み">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div>
            <SectionTitle title="事業と仕組み" />
            <p className="mt-3 text-sm leading-7 text-gray-700">
              企業からいただく協賛・参加費は、<strong>宿泊チケット・act・クーポン</strong>として学生へ還元。学生は参加しやすくなり、企業は地方学生に出会える——
              <span className="font-semibold">還元の循環</span>が生まれます。
            </p>
            {/* 簡易循環UI */}
            <div className="mt-6 flex flex-col gap-3 text-sm md:flex-row md:items-center md:gap-4">
              <div className="rounded-xl border border-[#b58b36]/30 bg-white px-4 py-3 shadow-sm">
                <p className="font-semibold text-[#5e3c1e]">企業</p>
                <p className="text-gray-700">協賛・参加費</p>
              </div>
              <div aria-hidden className="mx-2 hidden select-none text-xl md:block">➡</div>
              <div className="rounded-xl border border-[#b58b36]/30 bg-white px-4 py-3 shadow-sm">
                <p className="font-semibold text-[#5e3c1e]">MiBase</p>
                <p className="text-gray-700">act / チケット / クーポン</p>
              </div>
              <div aria-hidden className="mx-2 hidden select-none text-xl md:block">➡</div>
              <div className="rounded-xl border border-[#b58b36]/30 bg-white px-4 py-3 shadow-sm">
                <p className="font-semibold text-[#5e3c1e]">学生</p>
                <p className="text-gray-700">参加しやすい・挑戦しやすい</p>
              </div>
            </div>
            <p className="mt-2 text-xs text-gray-600">
              ※ 学生負担の最小化と、企業との“自然な接点”づくりを両立します。
            </p>
          </div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:pl-6"
          >
            <img
              src={pointImage}
              alt="還元の循環を示す図解"
              className="mx-auto w-full max-w-md rounded-xl shadow-lg"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      {/* 企業が選べる 学生還元メニュー */}
      <section className="bg-[#f9f5e9] px-4 py-16" aria-label="企業が選べる学生還元メニュー">
        <div className="mx-auto w-full max-w-5xl">
          <SectionTitle kicker="For Companies" title="企業が選べる 学生還元メニュー" />
          <p className="mt-3 text-sm leading-7 text-gray-700">
            協賛金の一部は必ず学生へ。御社の方針に合わせて、以下からお選びいただけます。
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <Feature icon="🚌" title="交通費補助（act配布）" tone="a">
              参加学生へ一律actを付与。遠方からの参加障壁を下げ、参加率を向上します。
            </Feature>
            <Feature icon="🏨" title="宿泊サポート（チケット）" tone="b">
              MiBase拠点の宿泊割引チケットを提供。1泊=3,500act相当で実質無料を実現。
            </Feature>
            <Feature icon="💧" title={<span>ロゴ入りウォーター配布 <small className="ml-1 align-middle rounded-full bg-[#f3e8d0] px-2 py-0.5 text-[10px]">学内ブランディング</small></span>} tone="c">
              学内・イベントで御社ロゴ入りボトルを配布。CSRと日常接触を両立する“体験型広告”。
            </Feature>
            <Feature icon="🏠" title={<span>将来の拠点に協賛プレート <small className="ml-1 align-middle rounded-full bg-[#f3e8d0] px-2 py-0.5 text-[10px]">長期露出</small></span>} tone="a">
              MiBase House完成時に、ラウンジ等へ御社名を恒常掲出。地域・教育への継続支援を可視化。
            </Feature>
          </div>

          <div className="mt-6 rounded-2xl border border-black/5 bg-white p-5 text-sm text-gray-700 shadow-sm">
            <p className="font-semibold text-[#5e3c1e]">活用例（1口=10万円の場合）</p>
            <ul className="mt-2 list-inside list-disc">
              <li>交通費補助：1人3,000act × 30名（残額はロゴ水に充当）</li>
              <li>ロゴ入りウォーター：500ml×約600〜800本（ロットにより変動）</li>
              <li>協賛プレート：完成時に御社名を掲示（サイズ・位置は応相談）</li>
            </ul>
            <p className="mt-2 text-xs text-gray-500">※ 実数・単価は発注時期とロットで変動します。</p>
          </div>
        </div>
      </section>

      {/* イベント概要 + 実績 */}
      <section className="bg-[#fdf7e9] px-4 py-16" aria-label="イベント概要と実績">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-start gap-8 md:grid-cols-2">
          <div>
            <SectionTitle title="イベント概要" />
            <p className="mt-3 text-sm leading-7 text-gray-700">
              MiBaseのイベントは、合同説明会ではなく、
              <span className="font-semibold">「食と交流」</span>
              をきっかけに学生と企業が本音でつながる場です。地方学生でも参加しやすいよう、actで宿泊サポートし、
              <span className="font-semibold">ワクワクする導線</span>で参加率を高めます。
            </p>
            <ul className="mt-3 list-inside list-disc text-sm leading-7 text-gray-700">
              <li>コンセプト：タダ飯×就活（リラックスした交流）</li>
              <li>導線設計：クーポン・タスク・座談会で自然な接触</li>
              <li>将来展開：スカウト／人材紹介まで拡張予定</li>
            </ul>
          </div>
          <div className="md:pl-6">
            <SectionTitle kicker="Previous" title="この前の実績" />
            <div className="mt-3 rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-[#5e3c1e]">
                2025年8月4日｜MiBase × Tsukuba Intern 就活フェスタ
              </p>
              <ul className="mt-2 space-y-1 text-sm leading-7 text-gray-700">
                <li>
                  参加学生：<span className="font-semibold">約100名</span>（筑波大学を中心に）
                </li>
                <li>
                  登壇企業：<span className="font-semibold">5社</span>（ソフィエイト／リードスター／フリーダイブ／プログリット／えにらぽ）
                </li>
                <li>学生の声：「企業と気軽に話せた」「就活のモチベ上がった」</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* インターン連携 */}
      <section className="bg-[#f9f5e9] px-4 py-16" aria-label="インターンとの連携">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div>
            <SectionTitle title="インターンとの連携システム" />
            <div className="mt-6 space-y-4 text-sm leading-7 text-gray-700">
              <div>
                <h3 className="font-bold text-[#5e3c1e]">企業</h3>
                <p>提携企業はインターン学生の宿泊補助費をMiBaseへ。学生の挑戦を支援。</p>
              </div>
              <div>
                <h3 className="font-bold text-[#5e3c1e]">MiBase</h3>
                <p>学生に宿泊actを付与（例：3日インターン＝7,000act）。</p>
              </div>
              <div>
                <h3 className="font-bold text-[#5e3c1e]">学生</h3>
                <p>実質無料で東京に滞在し、成長の機会を最大化。</p>
              </div>
              <p className="text-xs text-gray-600">
                経済的障壁を下げ、機会の不均衡を是正します。
              </p>
            </div>
          </div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:pl-6"
          >
            <img
              src={internshipImage}
              alt="企業・MiBase・学生の連携図"
              className="mx-auto w-full max-w-md rounded-xl shadow-lg"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      {/* CTA — 学生/企業 */}
      <section className="bg-[#fdf7e9] px-4 py-16" aria-label="参加のご案内">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-10 md:flex-row md:items-center">
          <div className="md:w-1/2">
            <SectionTitle
              title={
                <span>
                  今すぐ<span className="text-[#b58b36]">MiBase</span>に登録しよう！
                </span>
              }
            />
            <div className="mt-4 text-sm leading-7 text-gray-700">
              <p className="mb-1">【登録前にご確認ください】</p>
              <ul className="list-inside list-disc">
                <li>
                  会員登録を行うことで、
                  <a
                    href="https://tabby-quit-71f.notion.site/ebd/246092e3179980918ebbc4d59492985a"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    利用規約
                  </a>
                  と
                  <a
                    href="https://tabby-quit-71f.notion.site/ebd/245092e317998076b652c6caf07384e0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    プライバシーポリシー
                  </a>
                  に同意したものとみなします。
                </li>
              </ul>
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-full bg-[#697c4a] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#556636]"
              >
                学生として登録する
              </Link>
              <Link
                to="/for-companies"
                className="inline-flex items-center justify-center rounded-full border border-[#697c4a]/30 px-6 py-3 text-sm font-semibold text-[#697c4a] hover:bg-[#697c4a]/5"
              >
                企業の方はこちら
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 text-center md:pl-6">
            <img
              src={registerImage}
              alt="学生登録のイメージ"
              className="mx-auto w-full max-w-xs sm:max-w-sm md:max-w-md rounded-xl shadow-lg"
              loading="lazy"
            />
            <p className="mt-2 text-sm text-gray-700">泊まれるだけじゃない。</p>
            <p className="text-xs text-gray-500">動けば、未来が手に入る！</p>
          </div>
        </div>
      </section>

      {/* Footer mini */}
      <footer className="border-t border-black/5 bg-white/70 px-4 py-6 text-center text-xs text-gray-600">
        <p>
          © {new Date().getFullYear()} MiBase — All rights reserved.
          <span className="mx-2">•</span>
          <Link to="/for-companies" className="underline">
            企業向け資料
          </Link>
        </p>
      </footer>
    </main>
  );
}
