import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchRelics } from "../services/relicApi";

export default function RelicListPage() {
  const [relics, setRelics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    q: "",
    character: "",
    rarity: "",
  });

  useEffect(() => {
    setLoading(true);
    setError("");
    fetchRelics(filters)
      .then((res) => setRelics(res.items ?? []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [filters]);

  if (loading) return <p className="page">レリックを読み込み中...</p>;
  if (error) return <p className="page">エラー: {error}</p>;

  return (
    <main className="page">
      <h1>レリック一覧</h1>
      <Link to="/">トップへ戻る</Link>
      <Link to="/relics/new">レリック登録へ</Link>
      <section className="filters">
        <input
          placeholder="フリーワード検索"
          value={filters.q}
          onChange={(e) => setFilters((p) => ({ ...p, q: e.target.value }))}
        />
        <select
          value={filters.character}
          onChange={(e) => setFilters((p) => ({ ...p, character: e.target.value }))}
        >
          <option value="">キャラクター（全て）</option>
          <option value="ironclad">ironclad</option>
          <option value="silent">silent</option>
          <option value="defect">defect</option>
          <option value="watcher">watcher</option>
          <option value="common">common</option>
        </select>
        <select
          value={filters.rarity}
          onChange={(e) => setFilters((p) => ({ ...p, rarity: e.target.value }))}
        >
          <option value="">レアリティ（全て）</option>
          <option value="starter">starter</option>
          <option value="common">common</option>
          <option value="uncommon">uncommon</option>
          <option value="rare">rare</option>
          <option value="boss">boss</option>
        </select>
      </section>
      <ul className="list">
        {relics.map((relic) => (
          <li key={relic.id}>
            <Link to={`/relics/${relic.id}`}>{relic.name}</Link>
            <span>{relic.rarity}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
