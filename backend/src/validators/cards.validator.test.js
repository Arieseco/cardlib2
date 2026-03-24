const {
  parseIdParam,
  parseListQuery,
  validateCardPayload,
} = require("./cards.validator");

describe("cards.validator", () => {
  it("parses list query defaults", () => {
    const parsed = parseListQuery({});
    expect(parsed.page).toBe(1);
    expect(parsed.limit).toBe(20);
  });

  it("throws on invalid page", () => {
    expect(() => parseListQuery({ page: "0" })).toThrow();
  });

  it("parses id param", () => {
    expect(parseIdParam("12")).toBe(12);
  });

  it("validates valid payload", () => {
    const payload = validateCardPayload({
      name: "ストライク",
      description: "6ダメージを与える",
      cardType: "attack",
      character: "ironclad",
      rarity: "common",
      cost: 1,
      isUpgraded: false,
      imageUrl: "https://example.com/a.png",
    });
    expect(payload.name).toBe("ストライク");
  });

  it("throws on invalid payload", () => {
    expect(() => validateCardPayload({})).toThrow();
  });
});
