const request = require("supertest");
const { app } = require("../app");
const {
  ensureTestDatabase,
  migrateTestDatabase,
  resetTestDatabase,
} = require("../test-utils/testDb");

describe("cards API integration", () => {
  beforeAll(async () => {
    await ensureTestDatabase();
    await migrateTestDatabase();
  });

  beforeEach(async () => {
    await resetTestDatabase();
  });

  it("performs cards CRUD", async () => {
    const createRes = await request(app).post("/api/cards").send({
      name: "Strike",
      description: "Deal damage",
      cardType: "attack",
      character: "ironclad",
      rarity: "common",
      cost: 1,
      isUpgraded: false,
      imageUrl: null,
    });
    expect(createRes.statusCode).toBe(201);
    const id = createRes.body.id;

    const listRes = await request(app).get("/api/cards");
    expect(listRes.statusCode).toBe(200);
    expect(listRes.body.total).toBe(1);

    const getRes = await request(app).get(`/api/cards/${id}`);
    expect(getRes.statusCode).toBe(200);
    expect(getRes.body.name).toBe("Strike");

    const updateRes = await request(app).put(`/api/cards/${id}`).send({
      name: "Strike+",
      description: "Deal more damage",
      cardType: "attack",
      character: "ironclad",
      rarity: "common",
      cost: 1,
      isUpgraded: true,
      imageUrl: null,
    });
    expect(updateRes.statusCode).toBe(200);
    expect(updateRes.body.isUpgraded).toBe(true);

    const deleteRes = await request(app).delete(`/api/cards/${id}`);
    expect(deleteRes.statusCode).toBe(204);

    const afterDelete = await request(app).get("/api/cards");
    expect(afterDelete.body.total).toBe(0);
  });
});
