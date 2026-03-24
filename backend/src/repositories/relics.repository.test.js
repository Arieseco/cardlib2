const { pool } = require("../db/pool");
const relicsRepository = require("./relics.repository");

describe("relics.repository", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("findAll returns rows and total", async () => {
    const queryMock = vi
      .spyOn(pool, "query")
      .mockResolvedValueOnce({ rows: [{ id: 1 }] })
      .mockResolvedValueOnce({ rows: [{ total: 2 }] });

    const result = await relicsRepository.findAll({
      q: "x",
      character: "common",
      rarity: "rare",
      page: 1,
      limit: 20,
    });

    expect(result.rows).toHaveLength(1);
    expect(result.total).toBe(2);
    expect(queryMock).toHaveBeenCalledTimes(2);
  });

  it("findById returns null when empty", async () => {
    vi.spyOn(pool, "query").mockResolvedValue({ rows: [] });
    const row = await relicsRepository.findById(1);
    expect(row).toBeNull();
  });

  it("create returns first row", async () => {
    vi.spyOn(pool, "query").mockResolvedValue({ rows: [{ id: 1, name: "r" }] });
    const row = await relicsRepository.create({
      name: "r",
      description: "d",
      character: "common",
      rarity: "rare",
      imageUrl: null,
    });
    expect(row.id).toBe(1);
  });

  it("updateById returns null when no updated row", async () => {
    vi.spyOn(pool, "query").mockResolvedValue({ rows: [] });
    const row = await relicsRepository.updateById(1, {
      name: "r",
      description: "d",
      character: "common",
      rarity: "rare",
      imageUrl: null,
    });
    expect(row).toBeNull();
  });

  it("deleteById returns false when rowCount is 0", async () => {
    vi.spyOn(pool, "query").mockResolvedValue({ rowCount: 0 });
    const deleted = await relicsRepository.deleteById(1);
    expect(deleted).toBe(false);
  });
});
