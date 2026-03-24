const express = require("express");
const cardsController = require("../controllers/cards.controller");

const router = express.Router();

router.get("/", cardsController.getCards);
router.get("/:id", cardsController.getCard);
router.post("/", cardsController.createCard);
router.put("/:id", cardsController.updateCard);
router.delete("/:id", cardsController.deleteCard);

module.exports = { cardsRouter: router };
