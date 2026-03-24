import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createRelic } from "../services/relicApi";

const initialForm = {
  name: "",
  description: "",
  character: "common",
  rarity: "common",
  imageUrl: "",
};

export default function RelicCreatePage() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const created = await createRelic({ ...form, imageUrl: form.imageUrl || null });
      navigate(`/relics/${created.id}`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page">
      <h1>レリック登録</h1>
      <Link to="/relics">レリック一覧へ戻る</Link>
      {error && <p>エラー: {error}</p>}
      <form className="form" onSubmit={onSubmit}>
        <input placeholder="名前" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
        <textarea placeholder="説明" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} />
        <input placeholder="character" value={form.character} onChange={(e) => setForm((p) => ({ ...p, character: e.target.value }))} />
        <input placeholder="rarity" value={form.rarity} onChange={(e) => setForm((p) => ({ ...p, rarity: e.target.value }))} />
        <input placeholder="imageUrl" value={form.imageUrl} onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value }))} />
        <button type="submit">登録</button>
      </form>
    </main>
  );
}
