const cardsService = require("./cards.service");
const cardsRepository = require("../repositories/cards.repository");

describe("cards.service", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("listCards maps rows to dto", async () => {
    vi.spyOn(cardsRepository, "findAll").mockResolvedValue({
      rows: [
        {
          id: 1,
          name: "n",
          description: "d",
          card_type: "attack",
          character: "ironclad",
          rarity: "common",
          cost: 1,
          is_upgraded: false,
          image_url: "u",
          created_at: "c",
          updated_at: "u2",
        },
      ],
      total: 1,
    });

    const result = await cardsService.listCards({ page: 1, limit: 20 });
    expect(result.items[0]).toEqual({
      id: 1,
      name: "n",
      description: "d",
      cardType: "attack",
      character: "ironclad",
      rarity: "common",
      cost: 1,
      isUpgraded: false,
      imageUrl: "u",
      createdAt: "c",
      updatedAt: "u2",
    });
  });

  it("getCardById returns null when not found", async () => {
    vi.spyOn(cardsRepository, "findById").mockResolvedValue(null);
    const result = await cardsService.getCardById(1);
    expect(result).toBeNull();
  });

  it("createCard maps repository row", async () => {
    vi.spyOn(cardsRepository, "create").mockResolvedValue({
      id: 1,
      name: "n",
      description: "d",
      card_type: "attack",
      character: "ironclad",
      rarity: "common",
      cost: 1,
      is_upgraded: false,
      image_url: null,
      created_at: "c",
      updated_at: "u",
    });
    const result = await cardsService.createCard({});
    expect(result.cardType).toBe("attack");
  });

  it("updateCard returns null when repository returns null", async () => {
    vi.spyOn(cardsRepository, "updateById").mockResolvedValue(null);
    const result = await cardsService.updateCard(1, {});
    expect(result).toBeNull();
  });

  it("deleteCard delegates repository", async () => {
    vi.spyOn(cardsRepository, "deleteById").mockResolvedValue(true);
    const result = await cardsService.deleteCard(1);
    expect(result).toBe(true);
  });
});
