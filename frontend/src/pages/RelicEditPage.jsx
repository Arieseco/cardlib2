import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchRelicById, updateRelic } from "../services/relicApi";

export default function RelicEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRelicById(id)
      .then((relic) =>
        setForm({
          name: relic.name,
          description: relic.description,
          character: relic.character,
          rarity: relic.rarity,
          imageUrl: relic.imageUrl ?? "",
        })
      )
      .catch((e) => setError(e.message));
  }, [id]);

  async function onSubmit(e) {
    e.preventDefault();
    try {
      await updateRelic(id, { ...form, imageUrl: form.imageUrl || null });
      navigate(`/relics/${id}`);
    } catch (err) {
      setError(err.message);
    }
  }

  if (!form) return <p className="page">読み込み中...</p>;

  return (
    <main className="page">
      <h1>レリック更新</h1>
      <Link to={`/relics/${id}`}>レリック詳細へ戻る</Link>
      {error && <p>エラー: {error}</p>}
      <form className="form" onSubmit={onSubmit}>
        <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
        <textarea value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} />
        <input value={form.character} onChange={(e) => setForm((p) => ({ ...p, character: e.target.value }))} />
        <input value={form.rarity} onChange={(e) => setForm((p) => ({ ...p, rarity: e.target.value }))} />
        <input value={form.imageUrl} onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value }))} />
        <button type="submit">更新</button>
      </form>
    </main>
  );
}
