const { pool } = require("../db/pool");

function buildWhereClause(filters, values) {
  const where = [];
  if (filters.q) {
    values.push(`%${filters.q}%`);
    const idx = values.length;
    where.push(`(name ILIKE $${idx} OR description ILIKE $${idx})`);
  }
  if (filters.character) {
    values.push(filters.character);
    where.push(`character = $${values.length}`);
  }
  if (filters.rarity) {
    values.push(filters.rarity);
    where.push(`rarity = $${values.length}`);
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
    SELECT id, name, description, character, rarity, image_url, created_at, updated_at
    FROM relics
    ${whereClause}
    ORDER BY id DESC
    LIMIT $${limitIndex} OFFSET $${offsetIndex}
  `;
  const countSql = `SELECT COUNT(*)::int AS total FROM relics ${whereClause}`;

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
    SELECT id, name, description, character, rarity, image_url, created_at, updated_at
    FROM relics
    WHERE id = $1
  `;
  const res = await pool.query(sql, [id]);
  return res.rows[0] || null;
}

async function create(relic) {
  const sql = `
    INSERT INTO relics (name, description, character, rarity, image_url)
    VALUES ($1,$2,$3,$4,$5)
    RETURNING id, name, description, character, rarity, image_url, created_at, updated_at
  `;
  const values = [relic.name, relic.description, relic.character, relic.rarity, relic.imageUrl];
  const res = await pool.query(sql, values);
  return res.rows[0];
}

async function updateById(id, relic) {
  const sql = `
    UPDATE relics
    SET
      name = $2,
      description = $3,
      character = $4,
      rarity = $5,
      image_url = $6,
      updated_at = NOW()
    WHERE id = $1
    RETURNING id, name, description, character, rarity, image_url, created_at, updated_at
  `;
  const values = [id, relic.name, relic.description, relic.character, relic.rarity, relic.imageUrl];
  const res = await pool.query(sql, values);
  return res.rows[0] || null;
}

async function deleteById(id) {
  const res = await pool.query("DELETE FROM relics WHERE id = $1", [id]);
  return res.rowCount > 0;
}

module.exports = {
  findAll,
  findById,
  create,
  updateById,
  deleteById,
};
