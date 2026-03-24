const relicsRepository = require("../repositories/relics.repository");

function toRelicDto(row) {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    character: row.character,
    rarity: row.rarity,
    imageUrl: row.image_url,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function listRelics(filters) {
  const result = await relicsRepository.findAll(filters);
  return {
    items: result.rows.map(toRelicDto),
    total: result.total,
    page: filters.page,
    limit: filters.limit,
  };
}

async function getRelicById(id) {
  const row = await relicsRepository.findById(id);
  return row ? toRelicDto(row) : null;
}

async function createRelic(payload) {
  const row = await relicsRepository.create(payload);
  return toRelicDto(row);
}

async function updateRelic(id, payload) {
  const row = await relicsRepository.updateById(id, payload);
  return row ? toRelicDto(row) : null;
}

async function deleteRelic(id) {
  return relicsRepository.deleteById(id);
}

module.exports = {
  listRelics,
  getRelicById,
  createRelic,
  updateRelic,
  deleteRelic,
};
