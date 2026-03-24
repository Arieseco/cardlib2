const { errorHandler } = require("./errorHandler");
const { notFoundHandler } = require("./notFoundHandler");

function createRes() {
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
  };
}

describe("middlewares", () => {
  it("errorHandler uses custom status/message/details", () => {
    const err = new Error("bad");
    err.status = 400;
    err.details = [{ field: "x", reason: "invalid" }];
    const res = createRes();

    errorHandler(err, {}, res, () => {});

    expect(res.statusCode).toBe(400);
    expect(res.payload).toEqual({
      message: "bad",
      details: [{ field: "x", reason: "invalid" }],
    });
  });

  it("errorHandler falls back to 500 defaults", () => {
    const res = createRes();
    errorHandler({}, {}, res, () => {});
    expect(res.statusCode).toBe(500);
    expect(res.payload).toEqual({
      message: "Internal Server Error",
      details: [],
    });
  });

  it("notFoundHandler returns 404", () => {
    const res = createRes();
    notFoundHandler({}, res);
    expect(res.statusCode).toBe(404);
    expect(res.payload).toEqual({ message: "Not Found" });
  });
});
