const request = require("supertest");
const { app } = require("./app");

describe("app", () => {
  it("returns health response", async () => {
    const res = await request(app).get("/api/health");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });
});
