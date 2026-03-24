import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchCards } from "../services/cardApi";

export default function CardListPage() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    q: "",
    cardType: "",
    character: "",
    rarity: "",
    upgraded: false,
  });

  useEffect(() => {
    setLoading(true);
    setError("");
    fetchCards(filters)
      .then((res) => setCards(res.items ?? []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [filters]);

  if (loading) return <p className="page">カードを読み込み中...</p>;
  if (error) return <p className="page">エラー: {error}</p>;

  return (
    <main className="page">
      <h1>カード一覧</h1>
      <Link to="/">トップへ戻る</Link>
      <Link to="/cards/new">カード登録へ</Link>
      <section className="filters">
        <input
          placeholder="フリーワード検索"
          value={filters.q}
          onChange={(e) => setFilters((p) => ({ ...p, q: e.target.value }))}
        />
        <select
          value={filters.cardType}
          onChange={(e) => setFilters((p) => ({ ...p, cardType: e.target.value }))}
        >
          <option value="">カードタイプ（全て）</option>
          <option value="attack">attack</option>
          <option value="skill">skill</option>
          <option value="power">power</option>
          <option value="status">status</option>
          <option value="curse">curse</option>
        </select>
        <select
          value={filters.character}
          onChange={(e) => setFilters((p) => ({ ...p, character: e.target.value }))}
        >
          <option value="">キャラクター（全て）</option>
          <option value="ironclad">ironclad</option>
          <option value="silent">silent</option>
          <option value="defect">defect</option>
          <option value="watcher">watcher</option>
        </select>
        <select
          value={filters.rarity}
          onChange={(e) => setFilters((p) => ({ ...p, rarity: e.target.value }))}
        >
          <option value="">レアリティ（全て）</option>
          <option value="common">common</option>
          <option value="uncommon">uncommon</option>
          <option value="rare">rare</option>
          <option value="special">special</option>
        </select>
        <label>
          <input
            type="checkbox"
            checked={filters.upgraded}
            onChange={(e) => setFilters((p) => ({ ...p, upgraded: e.target.checked }))}
          />
          アップグレード表示
        </label>
      </section>
      <ul className="list">
        {cards.map((card) => (
          <li key={card.id}>
            <Link to={`/cards/${card.id}`}>{card.name}</Link>
            <span>{card.rarity}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
