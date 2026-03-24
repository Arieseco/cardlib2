import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteRelic, fetchRelicById } from "../services/relicApi";

export default function RelicDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [relic, setRelic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRelicById(id)
      .then(setRelic)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="page">レリック詳細を読み込み中...</p>;
  if (error) return <p className="page">エラー: {error}</p>;
  if (!relic) return <p className="page">レリックが見つかりません</p>;

  async function onDelete() {
    if (!window.confirm("このレリックを削除しますか？")) return;
    try {
      await deleteRelic(id);
      navigate("/relics");
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <main className="page">
      <h1>{relic.name}</h1>
      <p>{relic.description}</p>
      <p>キャラクター: {relic.character}</p>
      <p>レアリティ: {relic.rarity}</p>
      <div className="actions">
        <Link to={`/relics/${id}/edit`}>編集</Link>
        <button type="button" onClick={onDelete}>
          削除
        </button>
      </div>
      <Link to="/relics">レリック一覧へ戻る</Link>
    </main>
  );
}
