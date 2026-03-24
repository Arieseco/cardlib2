import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchCardById, updateCard } from "../services/cardApi";

export default function CardEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCardById(id)
      .then((card) =>
        setForm({
          name: card.name,
          description: card.description,
          cardType: card.cardType,
          character: card.character,
          rarity: card.rarity,
          cost: card.cost ?? 0,
          isUpgraded: card.isUpgraded,
          imageUrl: card.imageUrl ?? "",
        })
      )
      .catch((e) => setError(e.message));
  }, [id]);

  async function onSubmit(e) {
    e.preventDefault();
    try {
      await updateCard(id, { ...form, imageUrl: form.imageUrl || null });
      navigate(`/cards/${id}`);
    } catch (err) {
      setError(err.message);
    }
  }

  if (!form) return <p className="page">読み込み中...</p>;

  return (
    <main className="page">
      <h1>カード更新</h1>
      <Link to={`/cards/${id}`}>カード詳細へ戻る</Link>
      {error && <p>エラー: {error}</p>}
      <form className="form" onSubmit={onSubmit}>
        <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
        <textarea value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} />
        <select value={form.cardType} onChange={(e) => setForm((p) => ({ ...p, cardType: e.target.value }))}>
          <option value="attack">attack</option>
          <option value="skill">skill</option>
          <option value="power">power</option>
          <option value="status">status</option>
          <option value="curse">curse</option>
        </select>
        <input value={form.character} onChange={(e) => setForm((p) => ({ ...p, character: e.target.value }))} />
        <input value={form.rarity} onChange={(e) => setForm((p) => ({ ...p, rarity: e.target.value }))} />
        <input type="number" min="0" value={form.cost} onChange={(e) => setForm((p) => ({ ...p, cost: Number(e.target.value) }))} />
        <label>
          <input type="checkbox" checked={form.isUpgraded} onChange={(e) => setForm((p) => ({ ...p, isUpgraded: e.target.checked }))} />
          isUpgraded
        </label>
        <input value={form.imageUrl} onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value }))} />
        <button type="submit">更新</button>
      </form>
    </main>
  );
}
