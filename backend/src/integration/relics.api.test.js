const request = require("supertest");
const { app } = require("../app");
const {
  ensureTestDatabase,
  migrateTestDatabase,
  resetTestDatabase,
} = require("../test-utils/testDb");

describe("relics API integration", () => {
  beforeAll(async () => {
    await ensureTestDatabase();
    await migrateTestDatabase();
  });

  beforeEach(async () => {
    await resetTestDatabase();
  });

  it("performs relics CRUD", async () => {
    const createRes = await request(app).post("/api/relics").send({
      name: "Burning Blood",
      description: "Heal after combat",
      character: "ironclad",
      rarity: "starter",
      imageUrl: null,
    });
    expect(createRes.statusCode).toBe(201);
    const id = createRes.body.id;

    const listRes = await request(app).get("/api/relics");
    expect(listRes.statusCode).toBe(200);
    expect(listRes.body.total).toBe(1);

    const getRes = await request(app).get(`/api/relics/${id}`);
    expect(getRes.statusCode).toBe(200);
    expect(getRes.body.name).toBe("Burning Blood");

    const updateRes = await request(app).put(`/api/relics/${id}`).send({
      name: "Burning Blood+",
      description: "Heal more after combat",
      character: "ironclad",
      rarity: "starter",
      imageUrl: null,
    });
    expect(updateRes.statusCode).toBe(200);
    expect(updateRes.body.name).toBe("Burning Blood+");

    const deleteRes = await request(app).delete(`/api/relics/${id}`);
    expect(deleteRes.statusCode).toBe(204);

    const afterDelete = await request(app).get("/api/relics");
    expect(afterDelete.body.total).toBe(0);
  });
});
