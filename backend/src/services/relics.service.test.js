const relicsService = require("./relics.service");
const relicsRepository = require("../repositories/relics.repository");

describe("relics.service", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("listRelics maps rows to dto", async () => {
    vi.spyOn(relicsRepository, "findAll").mockResolvedValue({
      rows: [
        {
          id: 1,
          name: "r",
          description: "d",
          character: "common",
          rarity: "rare",
          image_url: "u",
          created_at: "c",
          updated_at: "u2",
        },
      ],
      total: 1,
    });
    const result = await relicsService.listRelics({ page: 1, limit: 20 });
    expect(result.items[0].imageUrl).toBe("u");
  });

  it("getRelicById returns null when not found", async () => {
    vi.spyOn(relicsRepository, "findById").mockResolvedValue(null);
    const result = await relicsService.getRelicById(1);
    expect(result).toBeNull();
  });

  it("createRelic maps repository row", async () => {
    vi.spyOn(relicsRepository, "create").mockResolvedValue({
      id: 1,
      name: "r",
      description: "d",
      character: "common",
      rarity: "rare",
      image_url: null,
      created_at: "c",
      updated_at: "u",
    });
    const result = await relicsService.createRelic({});
    expect(result.name).toBe("r");
  });

  it("updateRelic returns null when repository returns null", async () => {
    vi.spyOn(relicsRepository, "updateById").mockResolvedValue(null);
    const result = await relicsService.updateRelic(1, {});
    expect(result).toBeNull();
  });

  it("deleteRelic delegates repository", async () => {
    vi.spyOn(relicsRepository, "deleteById").mockResolvedValue(true);
    const result = await relicsService.deleteRelic(1);
    expect(result).toBe(true);
  });
});
