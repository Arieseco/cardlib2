const {
  parseRelicListQuery,
  parseIdParam,
  validateRelicPayload,
} = require("./relics.validator");

describe("relics.validator", () => {
  it("parses list query defaults", () => {
    const parsed = parseRelicListQuery({});
    expect(parsed.page).toBe(1);
    expect(parsed.limit).toBe(20);
  });

  it("throws on invalid limit", () => {
    expect(() => parseRelicListQuery({ limit: "0" })).toThrow();
  });

  it("parses id param", () => {
    expect(parseIdParam("3")).toBe(3);
  });

  it("validates valid payload", () => {
    const payload = validateRelicPayload({
      name: "竜の血",
      description: "戦闘終了時に回復",
      character: "ironclad",
      rarity: "starter",
      imageUrl: "https://example.com/relic.png",
    });
    expect(payload.name).toBe("竜の血");
  });

  it("throws on invalid payload", () => {
    expect(() => validateRelicPayload({})).toThrow();
  });
});
