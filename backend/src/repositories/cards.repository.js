const { pool } = require("../db/pool");

function buildWhereClause(filters, values) {
  const where = [];
  if (filters.q) {
    values.push(`%${filters.q}%`);
    const idx = values.length;
    where.push(`(name ILIKE $${idx} OR description ILIKE $${idx})`);
  }
  if (filters.cardType) {
    values.push(filters.cardType);
    where.push(`card_type = $${values.length}`);
  }
  if (filters.character) {
    values.push(filters.character);
    where.push(`character = $${values.length}`);
  }
  if (filters.rarity) {
    values.push(filters.rarity);
    where.push(`rarity = $${values.length}`);
  }
  if (filters.upgraded !== undefined) {
    values.push(filters.upgraded);
    where.push(`is_upgraded = $${values.length}`);
  }
  return where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";
}

async function findAll(filters) {
  const values = [];
  const whereClause = buildWhereClause(filters, values);
  const offset = (filters.page - 1) * filters.limit;

  values.push(filters.limit, offset);
  const limitIndex = values.length - 1;
  const offsetIndex = values.length;

  const listSql = `
    SELECT id, name, description, card_type, character, rarity, cost, is_upgraded, image_url, created_at, updated_at
    FROM cards
    ${whereClause}
    ORDER BY id DESC
    LIMIT $${limitIndex} OFFSET $${offsetIndex}
  `;
  const countSql = `SELECT COUNT(*)::int AS total FROM cards ${whereClause}`;

  const [listRes, countRes] = await Promise.all([
    pool.query(listSql, values),
    pool.query(countSql, values.slice(0, values.length - 2)),
  ]);

  return {
    rows: listRes.rows,
    total: countRes.rows[0]?.total ?? 0,
  };
}

async function findById(id) {
  const sql = `
    SELECT id, name, description, card_type, character, rarity, cost, is_upgraded, image_url, created_at, updated_at
    FROM cards
    WHERE id = $1
  `;
  const res = await pool.query(sql, [id]);
  return res.rows[0] || null;
}

async function create(card) {
  const sql = `
    INSERT INTO cards (name, description, card_type, character, rarity, cost, is_upgraded, image_url)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
    RETURNING id, name, description, card_type, character, rarity, cost, is_upgraded, image_url, created_at, updated_at
  `;
  const values = [
    card.name,
    card.description,
    card.cardType,
    card.character,
    card.rarity,
    card.cost,
    card.isUpgraded,
    card.imageUrl,
  ];
  const res = await pool.query(sql, values);
  return res.rows[0];
}

async function updateById(id, card) {
  const sql = `
    UPDATE cards
    SET
      name = $2,
      description = $3,
      card_type = $4,
      character = $5,
      rarity = $6,
      cost = $7,
      is_upgraded = $8,
      image_url = $9,
      updated_at = NOW()
    WHERE id = $1
    RETURNING id, name, description, card_type, character, rarity, cost, is_upgraded, image_url, created_at, updated_at
  `;
  const values = [
    id,
    card.name,
    card.description,
    card.cardType,
    card.character,
    card.rarity,
    card.cost,
    card.isUpgraded,
    card.imageUrl,
  ];
  const res = await pool.query(sql, values);
  return res.rows[0] || null;
}

async function deleteById(id) {
  const res = await pool.query("DELETE FROM cards WHERE id = $1", [id]);
  return res.rowCount > 0;
}

module.exports = {
  findAll,
  findById,
  create,
  updateById,
  deleteById,
};
