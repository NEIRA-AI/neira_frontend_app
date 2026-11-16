import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

export type StatusRead = components["schemas"]["StatusRead"];
export type FunnelRead = components["schemas"]["FunnelRead"];
export type FunnelDeletionImpact =
  components["schemas"]["FunnelDeletionImpact"];
export type CreateFunnelInput = components["schemas"]["FunnelCreate"];
export type UpdateFunnelInput = components["schemas"]["FunnelUpdate"];
export type CreateStatusInput = components["schemas"]["StatusCreate"];
export type UpdateStatusInput = components["schemas"]["StatusUpdate"];
export type FollowUpConfiguration =
  components["schemas"]["FollowUpConfiguration"];
export type FollowUpChannelPolicy =
  components["schemas"]["FollowUpChannelPolicy"];
export type StatusFollowUpRead = components["schemas"]["StatusFollowUpRead"];
export type StatusFollowUpUpdate =
  components["schemas"]["StatusFollowUpUpdate"];
export type StatusHandoffConfiguration =
  components["schemas"]["StatusHandoffConfiguration"];
export type StatusHandoffRead = components["schemas"]["StatusHandoffRead"];
export type StatusHandoffUpdate = components["schemas"]["StatusHandoffUpdate"];

type StatusReference = { funnelId: string; statusId: string };

export const funnelsQueryKey = (workspaceId: string) =>
  ["private", "funnels", workspaceId] as const;

export const statusFollowUpQueryKey = (
  workspaceId: string,
  { funnelId, statusId }: StatusReference,
) =>
  [...funnelsQueryKey(workspaceId), "follow-up", funnelId, statusId] as const;

function statusFollowUpPath({ funnelId, statusId }: StatusReference) {
  return `/funnels/${encodeURIComponent(funnelId)}/statuses/${encodeURIComponent(statusId)}/follow-up`;
}

export async function getStatusFollowUp(
  workspaceId: string,
  status: StatusReference,
  signal: AbortSignal,
): Promise<StatusFollowUpRead> {
  const { data } = await api.get<StatusFollowUpRead>(
    statusFollowUpPath(status),
    {
      signal,
      workspace: true,
      workspaceScopeId: workspaceId,
    },
  );
  return data;
}

export async function saveStatusFollowUp({
  workspaceId,
  funnelId,
  statusId,
  ...changes
}: StatusReference &
  StatusFollowUpUpdate & { workspaceId: string }): Promise<StatusFollowUpRead> {
  const { data } = await api.put<StatusFollowUpRead>(
    statusFollowUpPath({ funnelId, statusId }),
    changes,
    { workspace: true, workspaceScopeId: workspaceId },
  );
  return data;
}

export const statusHandoffQueryKey = (
  workspaceId: string,
  { funnelId, statusId }: StatusReference,
) => [...funnelsQueryKey(workspaceId), "handoff", funnelId, statusId] as const;

function statusHandoffPath({ funnelId, statusId }: StatusReference) {
  return `/funnels/${encodeURIComponent(funnelId)}/statuses/${encodeURIComponent(statusId)}/handoff`;
}

export async function getStatusHandoff(
  workspaceId: string,
  status: StatusReference,
  signal: AbortSignal,
): Promise<StatusHandoffRead> {
  const { data } = await api.get<StatusHandoffRead>(statusHandoffPath(status), {
    signal,
    workspace: true,
    workspaceScopeId: workspaceId,
  });
  return data;
}

export async function saveStatusHandoff({
  workspaceId,
  funnelId,
  statusId,
  ...changes
}: StatusReference &
  StatusHandoffUpdate & { workspaceId: string }): Promise<StatusHandoffRead> {
  const { data } = await api.put<StatusHandoffRead>(
    statusHandoffPath({ funnelId, statusId }),
    changes,
    { workspace: true, workspaceScopeId: workspaceId },
  );
  return data;
}

export async function listFunnels(): Promise<FunnelRead[]> {
  const { data } = await api.get<FunnelRead[]>("/funnels", { workspace: true });
  return data;
}

export async function getFunnel(id: string): Promise<FunnelRead> {
  const { data } = await api.get<FunnelRead>(
    `/funnels/${encodeURIComponent(id)}`,
    {
      workspace: true,
    },
  );
  return data;
}

export async function createFunnel(
  input: CreateFunnelInput,
): Promise<FunnelRead> {
  const { data } = await api.post<FunnelRead>("/funnels", input, {
    workspace: true,
  });
  return data;
}

export async function updateFunnel(
  input: { id: string } & UpdateFunnelInput,
): Promise<FunnelRead> {
  const { id, ...changes } = input;
  const { data } = await api.patch<FunnelRead>(
    `/funnels/${encodeURIComponent(id)}`,
    changes,
    { workspace: true },
  );
  return data;
}

export async function deleteFunnel(id: string): Promise<void> {
  await api.delete(`/funnels/${encodeURIComponent(id)}`, { workspace: true });
}

export async function getFunnelDeletionImpact(
  id: string,
): Promise<FunnelDeletionImpact> {
  const { data } = await api.get<FunnelDeletionImpact>(
    `/funnels/${encodeURIComponent(id)}/deletion-impact`,
    { workspace: true },
  );
  return data;
}

export async function createStatus({
  funnelId,
  ...status
}: { funnelId: string } & CreateStatusInput): Promise<FunnelRead> {
  const { data } = await api.post<FunnelRead>(
    `/funnels/${encodeURIComponent(funnelId)}/statuses`,
    status,
    { workspace: true },
  );
  return data;
}

export async function updateStatus({
  funnelId,
  statusId,
  ...changes
}: {
  funnelId: string;
  statusId: string;
} & UpdateStatusInput): Promise<FunnelRead> {
  const { data } = await api.patch<FunnelRead>(
    `/funnels/${encodeURIComponent(funnelId)}/statuses/${encodeURIComponent(statusId)}`,
    changes,
    { workspace: true },
  );
  return data;
}

export async function deleteStatus(input: {
  funnelId: string;
  statusId: string;
}): Promise<void> {
  await api.delete(
    `/funnels/${encodeURIComponent(input.funnelId)}/statuses/${encodeURIComponent(input.statusId)}`,
    { workspace: true },
  );
}

export async function reorderStatuses(input: {
  funnelId: string;
  statusIds: string[];
}): Promise<FunnelRead> {
  const { data } = await api.put<FunnelRead>(
    `/funnels/${encodeURIComponent(input.funnelId)}/statuses/order`,
    { status_ids: input.statusIds },
    { workspace: true },
  );
  return data;
}

export async function makeEntryStatus(input: {
  funnelId: string;
  statusId: string;
}): Promise<FunnelRead> {
  const { data } = await api.post<FunnelRead>(
    `/funnels/${encodeURIComponent(input.funnelId)}/statuses/${encodeURIComponent(input.statusId)}/make-entry`,
    undefined,
    { workspace: true },
  );
  return data;
}
