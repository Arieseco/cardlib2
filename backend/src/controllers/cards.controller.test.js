const cardsController = require("./cards.controller");
const cardsService = require("../services/cards.service");

function createMockRes() {
  return {
    statusCode: 200,
    payload: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.payload = data;
      return this;
    },
    send(data) {
      this.payload = data;
      return this;
    },
  };
}

describe("cards.controller", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("getCards returns list response", async () => {
    vi.spyOn(cardsService, "listCards").mockResolvedValue({
      items: [],
      total: 0,
      page: 1,
      limit: 20,
    });
    const req = { query: {} };
    const res = createMockRes();
    const next = vi.fn();

    await cardsController.getCards(req, res, next);

    expect(res.statusCode).toBe(200);
    expect(res.payload).toEqual({ items: [], total: 0, page: 1, limit: 20 });
    expect(next).not.toHaveBeenCalled();
  });

  it("getCard returns 404 when card not found", async () => {
    vi.spyOn(cardsService, "getCardById").mockResolvedValue(null);
    const req = { params: { id: "999" } };
    const res = createMockRes();
    const next = vi.fn();

    await cardsController.getCard(req, res, next);

    expect(res.statusCode).toBe(404);
    expect(res.payload).toEqual({ message: "カードが見つかりません" });
    expect(next).not.toHaveBeenCalled();
  });

  it("createCard returns 201 on success", async () => {
    vi.spyOn(cardsService, "createCard").mockResolvedValue({ id: 1, name: "x" });
    const req = {
      body: {
        name: "n",
        description: "d",
        cardType: "attack",
        character: "ironclad",
        rarity: "common",
        cost: 1,
        isUpgraded: false,
        imageUrl: null,
      },
    };
    const res = createMockRes();
    const next = vi.fn();

    await cardsController.createCard(req, res, next);

    expect(res.statusCode).toBe(201);
    expect(res.payload).toEqual({ id: 1, name: "x" });
    expect(next).not.toHaveBeenCalled();
  });

  it("deleteCard returns 204 on success", async () => {
    vi.spyOn(cardsService, "deleteCard").mockResolvedValue(true);
    const req = { params: { id: "1" } };
    const res = createMockRes();
    const next = vi.fn();

    await cardsController.deleteCard(req, res, next);

    expect(res.statusCode).toBe(204);
    expect(next).not.toHaveBeenCalled();
  });
});
