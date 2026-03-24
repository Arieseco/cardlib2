function makeValidationError(message, details = []) {
  const err = new Error(message);
  err.status = 400;
  err.details = details;
  return err;
}

function parseRelicListQuery(query) {
  const page = Number(query.page ?? 1);
  const limit = Number(query.limit ?? 20);

  if (!Number.isInteger(page) || page < 1) {
    throw makeValidationError("page は 1 以上の整数で指定してください", [
      { field: "page", reason: "invalid" },
    ]);
  }
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    throw makeValidationError("limit は 1 から 100 の整数で指定してください", [
      { field: "limit", reason: "invalid" },
    ]);
  }

  return {
    q: query.q?.trim() || undefined,
    character: query.character?.trim() || undefined,
    rarity: query.rarity?.trim() || undefined,
    page,
    limit,
  };
}

function parseIdParam(idParam) {
  const id = Number(idParam);
  if (!Number.isInteger(id) || id < 1) {
    throw makeValidationError("id は 1 以上の整数で指定してください", [
      { field: "id", reason: "invalid" },
    ]);
  }
  return id;
}

function validateRelicPayload(body) {
  const details = [];
  const data = {
    name: body.name,
    description: body.description,
    character: body.character,
    rarity: body.rarity,
    imageUrl: body.imageUrl,
  };

  if (!data.name || typeof data.name !== "string" || data.name.trim().length === 0) {
    details.push({ field: "name", reason: "必須です" });
  } else if (data.name.length > 100) {
    details.push({ field: "name", reason: "100文字以内で入力してください" });
  }

  if (
    !data.description ||
    typeof data.description !== "string" ||
    data.description.trim().length === 0
  ) {
    details.push({ field: "description", reason: "必須です" });
  } else if (data.description.length > 2000) {
    details.push({ field: "description", reason: "2000文字以内で入力してください" });
  }

  if (!data.character || typeof data.character !== "string") {
    details.push({ field: "character", reason: "必須です" });
  }
  if (!data.rarity || typeof data.rarity !== "string") {
    details.push({ field: "rarity", reason: "必須です" });
  }
  if (data.imageUrl !== undefined && data.imageUrl !== null && typeof data.imageUrl !== "string") {
    details.push({ field: "imageUrl", reason: "文字列で指定してください" });
  }

  if (details.length > 0) {
    throw makeValidationError("入力値が不正です", details);
  }

  return {
    name: data.name.trim(),
    description: data.description.trim(),
    character: data.character.trim(),
    rarity: data.rarity.trim(),
    imageUrl: data.imageUrl ?? null,
  };
}

module.exports = {
  parseRelicListQuery,
  parseIdParam,
  validateRelicPayload,
};
