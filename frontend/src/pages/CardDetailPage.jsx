import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteCard, fetchCardById } from "../services/cardApi";

export default function CardDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCardById(id)
      .then(setCard)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="page">カード詳細を読み込み中...</p>;
  if (error) return <p className="page">エラー: {error}</p>;
  if (!card) return <p className="page">カードが見つかりません</p>;

  async function onDelete() {
    if (!window.confirm("このカードを削除しますか？")) return;
    try {
      await deleteCard(id);
      navigate("/cards");
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <main className="page">
      <h1>{card.name}</h1>
      <p>{card.description}</p>
      <p>タイプ: {card.cardType}</p>
      <p>キャラクター: {card.character}</p>
      <p>レアリティ: {card.rarity}</p>
      <div className="actions">
        <Link to={`/cards/${id}/edit`}>編集</Link>
        <button type="button" onClick={onDelete}>
          削除
        </button>
      </div>
      <Link to="/cards">カード一覧へ戻る</Link>
    </main>
  );
}
