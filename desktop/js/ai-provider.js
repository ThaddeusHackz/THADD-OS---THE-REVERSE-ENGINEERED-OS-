/* OpenRouter client helpers shared by QODER/JARVIS, Settings and Terminal. */
export const OPENROUTER_API_BASE = "https://openrouter.ai/api/v1";
export const OPENROUTER_CHAT_URL = `${OPENROUTER_API_BASE}/chat/completions`;
export const OPENROUTER_MODELS_URL = `${OPENROUTER_API_BASE}/models`;

const MODEL_CACHE_MS = 5 * 60 * 1000;
let modelCache = null;
let modelCacheAt = 0;
let modelRequest = null;
let modelRequestVersion = 0;

/** OpenRouter marks its free routes with an explicit :free model-id suffix. */
export function isFreeModelId(id) {
  return typeof id === "string" && id.includes("/") && id.endsWith(":free") && !/\s/.test(id);
}

function isZeroPrice(value) {
  if (typeof value === "boolean" || value === undefined || value === null || value === "") return false;
  const amount = Number(value);
  return Number.isFinite(amount) && amount === 0;
}

function isFreeTextPricing(pricing) {
  if (!pricing || !isZeroPrice(pricing.prompt) || !isZeroPrice(pricing.completion)) return false;
  return pricing.request === undefined || pricing.request === null || pricing.request === "" || isZeroPrice(pricing.request);
}

/**
 * Normalize the live /models catalog. By default only models that OpenRouter
 * explicitly lists as free and advertises `tools` support are returned.
 */
export function normalizeFreeModels(records, { requireTools = true } = {}) {
  const unique = new Map();
  for (const model of Array.isArray(records) ? records : []) {
    const id = model?.id;
    if (!isFreeModelId(id) || !isFreeTextPricing(model.pricing)) continue;
    const supported = Array.isArray(model.supported_parameters) ? model.supported_parameters : [];
    const supportsTools = supported.includes("tools");
    if (requireTools && !supportsTools) continue;
    const contextLength = Number(model.context_length || model.top_provider?.context_length || 0) || 0;
    unique.set(id, {
      id,
      name: String(model.name || id),
      contextLength,
      description: String(model.description || ""),
      supportsTools,
    });
  }
  return [...unique.values()].sort((a, b) => b.contextLength - a.contextLength || a.name.localeCompare(b.name));
}

/** Fetch the live catalog; never substitute a stale or paid model list. */
export async function fetchFreeModels({ refresh = false } = {}) {
  if (!refresh && modelCache && Date.now() - modelCacheAt < MODEL_CACHE_MS) return modelCache;
  if (!refresh && modelRequest) return modelRequest;

  const requestVersion = ++modelRequestVersion;
  const request = (async () => {
    const response = await fetch(OPENROUTER_MODELS_URL, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(payload.error?.message || `OpenRouter model list failed (HTTP ${response.status})`);
    }
    const models = normalizeFreeModels(payload.data);
    if (!models.length) throw new Error("OpenRouter currently lists no free models with tool-calling support.");
    // An explicit refresh supersedes any older in-flight result.
    if (requestVersion === modelRequestVersion) {
      modelCache = models;
      modelCacheAt = Date.now();
    }
    return models;
  })();
  modelRequest = request;

  try {
    return await request;
  } finally {
    if (modelRequest === request) modelRequest = null;
  }
}

export function resolveFreeModel(preferredId, models) {
  const available = Array.isArray(models) ? models : [];
  return available.find((model) => model.id === preferredId && isFreeModelId(model.id) && model.supportsTools) || available[0] || null;
}

export function openRouterHeaders(apiKey) {
  if (typeof apiKey === "string" && apiKey.trim().toLowerCase().startsWith("gsk_")) {
    throw new Error("Groq API keys are not compatible with OpenRouter; provide an OpenRouter key instead.");
  }
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
    "X-Title": "THADD OS",
  };
  if (typeof location !== "undefined" && /^https?:/.test(location.origin || "")) {
    headers["HTTP-Referer"] = location.origin;
  }
  return headers;
}

export function freeModelLabel(model) {
  const context = model?.contextLength ? ` · ${Math.round(model.contextLength / 1000)}K context` : "";
  return `${model?.name || model?.id || "OpenRouter model"}${context} · FREE · tools`;
}
