const relicsController = require("./relics.controller");
const relicsService = require("../services/relics.service");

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

describe("relics.controller", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("getRelics returns list response", async () => {
    vi.spyOn(relicsService, "listRelics").mockResolvedValue({
      items: [],
      total: 0,
      page: 1,
      limit: 20,
    });
    const req = { query: {} };
    const res = createMockRes();
    const next = vi.fn();

    await relicsController.getRelics(req, res, next);

    expect(res.statusCode).toBe(200);
    expect(res.payload).toEqual({ items: [], total: 0, page: 1, limit: 20 });
    expect(next).not.toHaveBeenCalled();
  });

  it("getRelic returns 404 when relic not found", async () => {
    vi.spyOn(relicsService, "getRelicById").mockResolvedValue(null);
    const req = { params: { id: "999" } };
    const res = createMockRes();
    const next = vi.fn();

    await relicsController.getRelic(req, res, next);

    expect(res.statusCode).toBe(404);
    expect(res.payload).toEqual({ message: "レリックが見つかりません" });
    expect(next).not.toHaveBeenCalled();
  });

  it("createRelic returns 201 on success", async () => {
    vi.spyOn(relicsService, "createRelic").mockResolvedValue({ id: 1, name: "x" });
    const req = {
      body: {
        name: "n",
        description: "d",
        character: "common",
        rarity: "rare",
        imageUrl: null,
      },
    };
    const res = createMockRes();
    const next = vi.fn();

    await relicsController.createRelic(req, res, next);

    expect(res.statusCode).toBe(201);
    expect(res.payload).toEqual({ id: 1, name: "x" });
    expect(next).not.toHaveBeenCalled();
  });

  it("deleteRelic returns 204 on success", async () => {
    vi.spyOn(relicsService, "deleteRelic").mockResolvedValue(true);
    const req = { params: { id: "1" } };
    const res = createMockRes();
    const next = vi.fn();

    await relicsController.deleteRelic(req, res, next);

    expect(res.statusCode).toBe(204);
    expect(next).not.toHaveBeenCalled();
  });
});
