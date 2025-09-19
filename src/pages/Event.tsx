import LineFriendButton from "../pages/LineFriendButton";

const BG_URL = "/event.jpg";

export default function EventPage() {
  return (
    <div
      className="min-h-screen bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${BG_URL})` }}
    >
      <div className="min-h-screen w-full bg-black/60 flex items-center justify-center px-4 py-12">
        <main className="w-full max-w-5xl space-y-12">
          {/* ==================== イベント① ITF Career ==================== */}
          <EventCard
            tag="筑波大限定キャリアイベント"
            title="I.T.F Career 2025（MiBase × Tsukuba Intern）"
            subtitle="「つくばにチャンスを」—— 学生と企業が本気で出会う1日"
            date="2025年10月25日（土）10:00–17:00"
            place="つくば国際会議場（エポカルつくば）多目的ホール"
            scale="企業 最大30社／学生 約200名"
            timetable={[
              "10:00–10:30　オープニング／企業5分ピッチ",
              "10:30–16:30　ブース交流（スタンプラリー）",
              "16:30–17:00　クロージング",
            ]}
            badges={[
              { label: "参加費", value: "無料（学生）" },
              { label: "服装", value: "自由（私服OK）" },
              { label: "持ち物", value: "学生証・メモ" },
            ]}
            mapUrl="https://maps.app.goo.gl/8eYV5Gf5dJ9Q1o8e7"
          />

          {/* ==================== イベント② 運動部限定 ==================== */}
          <EventCard
            tag="運動部限定キャリアイベント"
            title="I.T.F Career × 筑波大学 運動部キャリアフォーラム"
            subtitle="チームワーク・リーダーシップ・継続力を持つ運動部生と企業が出会う"
            date="2025年9月29日（月）11:30–14:30"
            place="めんとるステーションつくば"
            scale="企業 最大5社／学生 約40名（運動部所属27卒）"
            timetable={[
              "11:30–12:00　オープニング／企業3分ピッチ",
              "12:00–14:00　少人数対話セッション",
              "14:00–14:30　クロージング",
            ]}
            badges={[
              { label: "参加費", value: "無料（学生）" },
              { label: "服装", value: "自由（私服OK）" },
              { label: "対象", value: "筑波大学 運動部所属 27卒" },
            ]}
          />

          {/* ==================== イベント③ 大学院生限定 ==================== */}
          <EventCard
            tag="大学院生限定キャリアイベント"
            title="I.T.F Career × 筑波大学 大学院キャリアフォーラム"
            subtitle="研究力・専門性・課題解決力を持つ大学院生と企業が出会う"
            date="2025年9月30日（火）11:30–14:30"
            place="めんとるステーションつくば"
            scale="企業 最大5社／学生 約40名（大学院生 27卒中心）"
            timetable={[
              "11:30–12:00　オープニング／企業3分ピッチ",
              "12:00–14:00　少人数対話セッション",
              "14:00–14:30　クロージング",
            ]}
            badges={[
              { label: "参加費", value: "無料（学生）" },
              { label: "服装", value: "自由（私服OK）" },
              { label: "対象", value: "筑波大学 大学院生（27卒）" },
            ]}
          />
        </main>
      </div>
    </div>
  );
}

/* イベントカード部品 */
function EventCard({
  tag,
  title,
  subtitle,
  date,
  place,
  scale,
  timetable,
  badges,
  mapUrl,
}: {
  tag: string;
  title: string;
  subtitle: string;
  date: string;
  place: string;
  scale: string;
  timetable: string[];
  badges: { label: string; value: string }[];
  mapUrl?: string;
}) {
  return (
    <section className="rounded-2xl bg-white/95 text-gray-900 shadow-2xl p-6 md:p-10">
      <header className="text-center">
        <p className="inline-flex items-center gap-2 text-xs md:text-sm font-medium text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full">
          {tag}
        </p>
        <h1 className="mt-4 text-2xl md:text-3xl font-extrabold tracking-tight">
          {title}
        </h1>
        <p className="mt-2 text-base md:text-lg text-gray-600">{subtitle}</p>
      </header>

      {/* 基本情報 */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <InfoCard label="日時" value={date} icon="🗓️" />
        <InfoCard label="会場" value={place} icon="📍" />
        <InfoCard label="規模" value={scale} icon="👥" />
      </div>

      {/* タイムテーブル */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold">タイムテーブル</h2>
        <ul className="mt-3 space-y-2 text-sm md:text-base">
          {timetable.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>

      {/* 参加要項 */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {badges.map((b, i) => (
          <Badge key={i} label={b.label} value={b.value} />
        ))}
      </div>

      {/* CTA */}
      <div className="mt-8 text-center">
        <p className="text-lg font-semibold mb-2">
          📲 LINEから事前登録をお願いします
        </p>
        <LineFriendButton />
        {mapUrl && (
          <div className="mt-4">
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-indigo-700 hover:text-indigo-900 underline"
            >
              🗺️ アクセス（会場）
            </a>
          </div>
        )}
      </div>

      <footer className="mt-8 text-xs md:text-sm text-gray-500">
        主催：Tsukuba Intern / MiBase
      </footer>
    </section>
  );
}

function InfoCard({ label, value, icon }: { label: string; value: string; icon?: string }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white px-4 py-3">
      <p className="text-xs text-gray-500">
        {icon} {label}
      </p>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  );
}

function Badge({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-gray-50 border border-gray-200 p-4 text-center">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}
