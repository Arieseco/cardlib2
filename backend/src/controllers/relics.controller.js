const relicsService = require("../services/relics.service");
const {
  parseRelicListQuery,
  parseIdParam,
  validateRelicPayload,
} = require("../validators/relics.validator");

async function getRelics(req, res, next) {
  try {
    const query = parseRelicListQuery(req.query);
    const result = await relicsService.listRelics(query);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function getRelic(req, res, next) {
  try {
    const id = parseIdParam(req.params.id);
    const relic = await relicsService.getRelicById(id);
    if (!relic) {
      return res.status(404).json({ message: "レリックが見つかりません" });
    }
    return res.json(relic);
  } catch (err) {
    return next(err);
  }
}

async function createRelic(req, res, next) {
  try {
    const payload = validateRelicPayload(req.body);
    const relic = await relicsService.createRelic(payload);
    res.status(201).json(relic);
  } catch (err) {
    next(err);
  }
}

async function updateRelic(req, res, next) {
  try {
    const id = parseIdParam(req.params.id);
    const payload = validateRelicPayload(req.body);
    const relic = await relicsService.updateRelic(id, payload);
    if (!relic) {
      return res.status(404).json({ message: "レリックが見つかりません" });
    }
    return res.json(relic);
  } catch (err) {
    return next(err);
  }
}

async function deleteRelic(req, res, next) {
  try {
    const id = parseIdParam(req.params.id);
    const deleted = await relicsService.deleteRelic(id);
    if (!deleted) {
      return res.status(404).json({ message: "レリックが見つかりません" });
    }
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getRelics,
  getRelic,
  createRelic,
  updateRelic,
  deleteRelic,
};
