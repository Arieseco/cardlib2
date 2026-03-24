const { pool } = require("../db/pool");
const cardsRepository = require("./cards.repository");

describe("cards.repository", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("findAll returns rows and total", async () => {
    const queryMock = vi
      .spyOn(pool, "query")
      .mockResolvedValueOnce({ rows: [{ id: 1 }] })
      .mockResolvedValueOnce({ rows: [{ total: 2 }] });

    const result = await cardsRepository.findAll({
      q: "x",
      cardType: "attack",
      character: "ironclad",
      rarity: "common",
      upgraded: false,
      page: 1,
      limit: 20,
    });

    expect(result.rows).toHaveLength(1);
    expect(result.total).toBe(2);
    expect(queryMock).toHaveBeenCalledTimes(2);
  });

  it("findById returns null when empty", async () => {
    vi.spyOn(pool, "query").mockResolvedValue({ rows: [] });
    const row = await cardsRepository.findById(1);
    expect(row).toBeNull();
  });

  it("create returns first row", async () => {
    vi.spyOn(pool, "query").mockResolvedValue({ rows: [{ id: 1, name: "a" }] });
    const row = await cardsRepository.create({
      name: "a",
      description: "d",
      cardType: "attack",
      character: "ironclad",
      rarity: "common",
      cost: 1,
      isUpgraded: false,
      imageUrl: null,
    });
    expect(row.id).toBe(1);
  });

  it("updateById returns null when no updated row", async () => {
    vi.spyOn(pool, "query").mockResolvedValue({ rows: [] });
    const row = await cardsRepository.updateById(1, {
      name: "a",
      description: "d",
      cardType: "attack",
      character: "ironclad",
      rarity: "common",
      cost: 1,
      isUpgraded: false,
      imageUrl: null,
    });
    expect(row).toBeNull();
  });

  it("deleteById returns false when rowCount is 0", async () => {
    vi.spyOn(pool, "query").mockResolvedValue({ rowCount: 0 });
    const deleted = await cardsRepository.deleteById(1);
    expect(deleted).toBe(false);
  });
});
