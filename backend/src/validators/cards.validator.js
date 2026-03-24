function makeValidationError(message, details = []) {
  const err = new Error(message);
  err.status = 400;
  err.details = details;
  return err;
}

function parseListQuery(query) {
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

  let upgraded;
  if (query.upgraded !== undefined) {
    if (query.upgraded === "true") upgraded = true;
    else if (query.upgraded === "false") upgraded = false;
    else {
      throw makeValidationError("upgraded は true/false で指定してください", [
        { field: "upgraded", reason: "invalid" },
      ]);
    }
  }

  return {
    q: query.q?.trim() || undefined,
    cardType: query.cardType?.trim() || undefined,
    character: query.character?.trim() || undefined,
    rarity: query.rarity?.trim() || undefined,
    upgraded,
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

function validateCardPayload(body) {
  const details = [];
  const data = {
    name: body.name,
    description: body.description,
    cardType: body.cardType,
    character: body.character,
    rarity: body.rarity,
    cost: body.cost,
    isUpgraded: body.isUpgraded,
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

  const allowedCardTypes = ["attack", "skill", "power", "status", "curse"];
  if (!allowedCardTypes.includes(data.cardType)) {
    details.push({ field: "cardType", reason: "指定値が不正です" });
  }

  if (!data.character || typeof data.character !== "string") {
    details.push({ field: "character", reason: "必須です" });
  }
  if (!data.rarity || typeof data.rarity !== "string") {
    details.push({ field: "rarity", reason: "必須です" });
  }

  if (data.cost !== null && data.cost !== undefined) {
    if (!Number.isInteger(data.cost) || data.cost < 0) {
      details.push({ field: "cost", reason: "0以上の整数で入力してください" });
    }
  }

  if (typeof data.isUpgraded !== "boolean") {
    details.push({ field: "isUpgraded", reason: "boolean で指定してください" });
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
    cardType: data.cardType,
    character: data.character.trim(),
    rarity: data.rarity.trim(),
    cost: data.cost ?? null,
    isUpgraded: data.isUpgraded,
    imageUrl: data.imageUrl ?? null,
  };
}

module.exports = {
  parseListQuery,
  parseIdParam,
  validateCardPayload,
};
