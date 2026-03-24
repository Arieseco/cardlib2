import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createCard } from "../services/cardApi";

const initialForm = {
  name: "",
  description: "",
  cardType: "attack",
  character: "ironclad",
  rarity: "common",
  cost: 1,
  isUpgraded: false,
  imageUrl: "",
};

export default function CardCreatePage() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const created = await createCard({
        ...form,
        imageUrl: form.imageUrl || null,
      });
      navigate(`/cards/${created.id}`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page">
      <h1>カード登録</h1>
      <Link to="/cards">カード一覧へ戻る</Link>
      {error && <p>エラー: {error}</p>}
      <form className="form" onSubmit={onSubmit}>
        <input placeholder="名前" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
        <textarea placeholder="説明" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} />
        <select value={form.cardType} onChange={(e) => setForm((p) => ({ ...p, cardType: e.target.value }))}>
          <option value="attack">attack</option>
          <option value="skill">skill</option>
          <option value="power">power</option>
          <option value="status">status</option>
          <option value="curse">curse</option>
        </select>
        <input placeholder="character" value={form.character} onChange={(e) => setForm((p) => ({ ...p, character: e.target.value }))} />
        <input placeholder="rarity" value={form.rarity} onChange={(e) => setForm((p) => ({ ...p, rarity: e.target.value }))} />
        <input type="number" min="0" value={form.cost} onChange={(e) => setForm((p) => ({ ...p, cost: Number(e.target.value) }))} />
        <label>
          <input type="checkbox" checked={form.isUpgraded} onChange={(e) => setForm((p) => ({ ...p, isUpgraded: e.target.checked }))} />
          isUpgraded
        </label>
        <input placeholder="imageUrl" value={form.imageUrl} onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value }))} />
        <button type="submit">登録</button>
      </form>
    </main>
  );
}
