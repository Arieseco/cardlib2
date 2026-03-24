import { apiRequest } from "./apiClient";

function buildQuery(filters = {}) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.character) params.set("character", filters.character);
  if (filters.rarity) params.set("rarity", filters.rarity);
  return params.toString() ? `?${params.toString()}` : "";
}

export function fetchRelics(filters) {
  return apiRequest(`/relics${buildQuery(filters)}`);
}

export function fetchRelicById(id) {
  return apiRequest(`/relics/${id}`);
}

export function createRelic(payload) {
  return apiRequest("/relics", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateRelic(id, payload) {
  return apiRequest(`/relics/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function deleteRelic(id) {
  return apiRequest(`/relics/${id}`, {
    method: "DELETE",
  });
}
