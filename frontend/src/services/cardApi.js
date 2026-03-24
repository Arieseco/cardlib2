import { apiRequest } from "./apiClient";

function buildQuery(filters = {}) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.cardType) params.set("cardType", filters.cardType);
  if (filters.character) params.set("character", filters.character);
  if (filters.rarity) params.set("rarity", filters.rarity);
  if (typeof filters.upgraded === "boolean") {
    params.set("upgraded", String(filters.upgraded));
  }
  return params.toString() ? `?${params.toString()}` : "";
}

export function fetchCards(filters) {
  return apiRequest(`/cards${buildQuery(filters)}`);
}

export function fetchCardById(id) {
  return apiRequest(`/cards/${id}`);
}

export function createCard(payload) {
  return apiRequest("/cards", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateCard(id, payload) {
  return apiRequest(`/cards/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function deleteCard(id) {
  return apiRequest(`/cards/${id}`, {
    method: "DELETE",
  });
}
