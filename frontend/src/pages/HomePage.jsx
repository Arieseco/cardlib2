import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <main className="page">
      <h1>Slay the Spire 2 ライブラリ</h1>
      <p>カードとレリックの情報を検索できます。</p>
      <div className="actions">
        <Link to="/cards">カード一覧へ</Link>
        <Link to="/relics">レリック一覧へ</Link>
      </div>
    </main>
  );
}
