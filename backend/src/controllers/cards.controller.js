const cardsService = require("../services/cards.service");
const {
  parseListQuery,
  parseIdParam,
  validateCardPayload,
} = require("../validators/cards.validator");

async function getCards(req, res, next) {
  try {
    const query = parseListQuery(req.query);
    const result = await cardsService.listCards(query);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function getCard(req, res, next) {
  try {
    const id = parseIdParam(req.params.id);
    const card = await cardsService.getCardById(id);
    if (!card) {
      return res.status(404).json({ message: "カードが見つかりません" });
    }
    return res.json(card);
  } catch (err) {
    return next(err);
  }
}

async function createCard(req, res, next) {
  try {
    const payload = validateCardPayload(req.body);
    const card = await cardsService.createCard(payload);
    res.status(201).json(card);
  } catch (err) {
    next(err);
  }
}

async function updateCard(req, res, next) {
  try {
    const id = parseIdParam(req.params.id);
    const payload = validateCardPayload(req.body);
    const card = await cardsService.updateCard(id, payload);
    if (!card) {
      return res.status(404).json({ message: "カードが見つかりません" });
    }
    return res.json(card);
  } catch (err) {
    return next(err);
  }
}

async function deleteCard(req, res, next) {
  try {
    const id = parseIdParam(req.params.id);
    const deleted = await cardsService.deleteCard(id);
    if (!deleted) {
      return res.status(404).json({ message: "カードが見つかりません" });
    }
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getCards,
  getCard,
  createCard,
  updateCard,
  deleteCard,
};
