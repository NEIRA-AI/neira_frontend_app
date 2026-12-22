import { api } from "@/shared/api/client";
import type { paths } from "@/shared/api/generated/schema";

import { toolCatalogQueryKey } from "./tools-api";

export type AmoCrmConnection =
  paths["/api/v1/tools/amocrm/connection"]["get"]["responses"][200]["content"]["application/json"];
export type AmoCrmOAuthStart =
  paths["/api/v1/tools/amocrm/oauth/start"]["post"]["responses"][200]["content"]["application/json"];
type AmoCrmPipelines =
  paths["/api/v1/tools/amocrm/pipelines"]["get"]["responses"][200]["content"]["application/json"];
type AmoCrmRuleResult =
  paths["/api/v1/tools/amocrm/rules/{funnel_id}/{status_id}"]["get"]["responses"][200]["content"]["application/json"];
type AmoCrmLinkResult =
  paths["/api/v1/tools/amocrm/links/{inquiry_id}"]["get"]["responses"][200]["content"]["application/json"];
export type AmoCrmRuleInput =
  paths["/api/v1/tools/amocrm/rules/{funnel_id}/{status_id}"]["put"]["requestBody"]["content"]["application/json"];
export type AmoCrmLinkInput =
  paths["/api/v1/tools/amocrm/links/{inquiry_id}"]["put"]["requestBody"]["content"]["application/json"];

export const amoCrmToolId = "amocrm";
const path = "/tools/amocrm";

const scope = (workspaceScopeId: string, signal?: AbortSignal) => ({
  workspace: true,
  workspaceScopeId,
  signal,
});

export const amoCrmQueryKey = (workspaceId: string) =>
  [...toolCatalogQueryKey(workspaceId), amoCrmToolId] as const;
export const amoCrmConnectionKey = (workspaceId: string) =>
  [...amoCrmQueryKey(workspaceId), "connection"] as const;
export const amoCrmPipelinesKey = (workspaceId: string) =>
  [...amoCrmQueryKey(workspaceId), "pipelines"] as const;
export const amoCrmRuleKey = (
  workspaceId: string,
  funnelId: string,
  statusId: string,
) => [...amoCrmQueryKey(workspaceId), "rules", funnelId, statusId] as const;
export const amoCrmLinkKey = (workspaceId: string, inquiryId: string) =>
  [...amoCrmQueryKey(workspaceId), "links", inquiryId] as const;

function rulePath(funnelId: string, statusId: string) {
  return `${path}/rules/${encodeURIComponent(funnelId)}/${encodeURIComponent(statusId)}`;
}

function linkPath(inquiryId: string) {
  return `${path}/links/${encodeURIComponent(inquiryId)}`;
}

export async function getAmoCrmConnection(
  workspaceId: string,
  signal: AbortSignal,
) {
  const { data } = await api.get<AmoCrmConnection>(
    `${path}/connection`,
    scope(workspaceId, signal),
  );
  return data;
}

export async function startAmoCrmOAuth(workspaceId: string) {
  const { data } = await api.post<AmoCrmOAuthStart>(
    `${path}/oauth/start`,
    undefined,
    scope(workspaceId),
  );
  return data;
}

export async function disconnectAmoCrm(workspaceId: string) {
  await api.delete(`${path}/connection`, scope(workspaceId));
}

export async function getAmoCrmPipelines(
  workspaceId: string,
  signal: AbortSignal,
) {
  const { data } = await api.get<AmoCrmPipelines>(
    `${path}/pipelines`,
    scope(workspaceId, signal),
  );
  return data;
}

export async function getAmoCrmRule(
  workspaceId: string,
  funnelId: string,
  statusId: string,
  signal: AbortSignal,
) {
  const { data } = await api.get<AmoCrmRuleResult>(
    rulePath(funnelId, statusId),
    scope(workspaceId, signal),
  );
  return data;
}

export async function saveAmoCrmRule(
  workspaceId: string,
  funnelId: string,
  statusId: string,
  input: AmoCrmRuleInput,
) {
  const { data } = await api.put<AmoCrmRuleResult>(
    rulePath(funnelId, statusId),
    input,
    scope(workspaceId),
  );
  return data;
}

export async function removeAmoCrmRule(
  workspaceId: string,
  funnelId: string,
  statusId: string,
) {
  await api.delete(rulePath(funnelId, statusId), scope(workspaceId));
}

export async function getAmoCrmLink(
  workspaceId: string,
  inquiryId: string,
  signal: AbortSignal,
) {
  const { data } = await api.get<AmoCrmLinkResult>(
    linkPath(inquiryId),
    scope(workspaceId, signal),
  );
  return data;
}

export async function saveAmoCrmLink(
  workspaceId: string,
  inquiryId: string,
  input: AmoCrmLinkInput,
) {
  const { data } = await api.put<AmoCrmLinkResult>(
    linkPath(inquiryId),
    input,
    scope(workspaceId),
  );
  return data;
}

export async function removeAmoCrmLink(workspaceId: string, inquiryId: string) {
  await api.delete(linkPath(inquiryId), scope(workspaceId));
}
