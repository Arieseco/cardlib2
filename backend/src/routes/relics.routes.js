const express = require("express");
const relicsController = require("../controllers/relics.controller");

const router = express.Router();

router.get("/", relicsController.getRelics);
router.get("/:id", relicsController.getRelic);
router.post("/", relicsController.createRelic);
router.put("/:id", relicsController.updateRelic);
router.delete("/:id", relicsController.deleteRelic);

module.exports = { relicsRouter: router };
