import { useEffect } from "react";

export default function LineFriendButton() {
  useEffect(() => {
    // 外部スクリプトを読み込み
    const script = document.createElement("script");
    script.src = "https://www.line-website.com/social-plugins/js/thirdparty/loader.min.js";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      // クリーンアップ（再レンダリング時など）
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="my-6 flex justify-center">
      <div
        className="line-it-button"
        data-lang="ja"
        data-type="friend"
        data-env="REAL"
        data-lineId="@389ituek"
        style={{ display: "none" }}
      ></div>
    </div>
  );
}
