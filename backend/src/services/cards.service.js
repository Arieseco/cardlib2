const cardsRepository = require("../repositories/cards.repository");

function toCardDto(row) {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    cardType: row.card_type,
    character: row.character,
    rarity: row.rarity,
    cost: row.cost,
    isUpgraded: row.is_upgraded,
    imageUrl: row.image_url,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function listCards(filters) {
  const result = await cardsRepository.findAll(filters);
  return {
    items: result.rows.map(toCardDto),
    total: result.total,
    page: filters.page,
    limit: filters.limit,
  };
}

async function getCardById(id) {
  const row = await cardsRepository.findById(id);
  return row ? toCardDto(row) : null;
}

async function createCard(payload) {
  const row = await cardsRepository.create(payload);
  return toCardDto(row);
}

async function updateCard(id, payload) {
  const row = await cardsRepository.updateById(id, payload);
  return row ? toCardDto(row) : null;
}

async function deleteCard(id) {
  return cardsRepository.deleteById(id);
}

module.exports = {
  listCards,
  getCardById,
  createCard,
  updateCard,
  deleteCard,
};
