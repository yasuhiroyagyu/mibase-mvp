// src/components/Footer.tsx

import { FaInstagram, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 mt-16 border-t border-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between">
        {/* 左側：ロゴ or テキスト */}
        <div className="text-xl font-bold">MiBase</div>

        {/* 中央：ナビゲーション */}
        <div className="flex space-x-4 my-4 md:my-0">
          <a
            href="https://tabby-quit-71f.notion.site/ebd/246092e3179980918ebbc4d59492985a"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition"
          >
            利用規約
          </a>
          <a
            href="https://tabby-quit-71f.notion.site/ebd/245092e317998076b652c6caf07384e0"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition"
          >
            プライバシーポリシー
          </a>
        </div>

        {/* 右側：SNSアイコン */}
        <div className="flex space-x-4 text-2xl">
          <a href="https://www.instagram.com/mibase44/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-600">
            <FaInstagram />
          </a>
          <a href="https://x.com/MiBase44" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500">
            <FaXTwitter />
          </a>
        </div>
      </div>

      <div className="text-center text-sm text-gray-500 pb-4">
        © 2025 MiBase. All rights reserved.
      </div>
    </footer>
  );
}


