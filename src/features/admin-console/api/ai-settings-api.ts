import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

type Schemas = components["schemas"];
export type AISettings = Schemas["AISettingsRead"];
export type AISettingsUpdate = Schemas["AISettingsUpdate"];
export type AICatalog = Schemas["CatalogRead"];
export type AIModel = Schemas["CatalogModelRead"];
export type AIModelUpdate = Schemas["CatalogModelUpdate"];
export type GenerationParameters = Schemas["GenerationParameters"];
export type ModelReplacementPreview = Schemas["ModelReplacementPreview"];
export type ModelReplacementUpdate = Schemas["ModelReplacementUpdate"];
export type ModelReplacement = Schemas["ModelReplacementRead"];

const root = "/admin-console/ai";

export const aiAdminQueryKey = (userId: string) =>
  ["private", "admin-console", "ai", userId] as const;
export const aiSettingsQueryKey = (userId: string) =>
  [...aiAdminQueryKey(userId), "settings"] as const;
export const aiCatalogQueryKey = (userId: string) =>
  [...aiAdminQueryKey(userId), "models"] as const;

export async function getAISettings(signal: AbortSignal) {
  const { data } = await api.get<AISettings>(`${root}/settings`, { signal });
  return data;
}

export async function saveAISettings(input: AISettingsUpdate) {
  const { data } = await api.put<AISettings>(`${root}/settings`, input);
  return data;
}

export async function getAICatalog(signal: AbortSignal) {
  const { data } = await api.get<AICatalog>(`${root}/models`, { signal });
  return data;
}

export async function syncAICatalog() {
  const { data } = await api.post<AICatalog>(`${root}/models/sync`, undefined, {
    timeout: 60_000,
  });
  return data;
}

export async function saveAIModel(id: string, input: AIModelUpdate) {
  const path = id.split("/").map(encodeURIComponent).join("/");
  const { data } = await api.put<AIModel>(`${root}/models/${path}`, input);
  return data;
}

export async function previewModelReplacement(input: ModelReplacementPreview) {
  const { data } = await api.post<ModelReplacement>(
    `${root}/model-replacement/preview`,
    input,
  );
  return data;
}

export async function replaceModel(input: ModelReplacementUpdate) {
  const { data } = await api.post<ModelReplacement>(
    `${root}/model-replacement`,
    input,
    { timeout: 60_000 },
  );
  return data;
}
