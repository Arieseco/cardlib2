const express = require("express");
const cors = require("cors");
const { cardsRouter } = require("./routes/cards.routes");
const { relicsRouter } = require("./routes/relics.routes");
const { errorHandler } = require("./middlewares/errorHandler");
const { notFoundHandler } = require("./middlewares/notFoundHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/cards", cardsRouter);
app.use("/api/relics", relicsRouter);

app.use(notFoundHandler);

app.use(errorHandler);

module.exports = { app };
