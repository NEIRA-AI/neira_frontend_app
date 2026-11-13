import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useState } from "react";

import {
  getStatusHandoff,
  saveStatusHandoff,
  statusHandoffQueryKey,
  type StatusHandoffConfiguration,
  type StatusHandoffUpdate,
} from "../api/funnels-api";

const editableFields = [
  "enabled",
  "template",
  "email_subject",
  "summary_instructions",
  "repeat",
  "pause_agent",
  "on_manual_change",
] as const satisfies readonly (keyof StatusHandoffConfiguration)[];

type Draft = StatusHandoffUpdate & { statusId: string };

export function useStatusHandoff({
  active,
  funnelId,
  statusId,
  workspaceId,
}: {
  active: boolean;
  funnelId: string;
  statusId: string;
  workspaceId: string;
}) {
  const client = useQueryClient();
  const key = statusHandoffQueryKey(workspaceId, { funnelId, statusId });
  const query = useQuery({
    queryKey: key,
    queryFn: ({ signal }) =>
      getStatusHandoff(workspaceId, { funnelId, statusId }, signal),
    enabled: active,
  });
  const save = useMutation({
    mutationFn: saveStatusHandoff,
    onMutate: (input) =>
      client.cancelQueries({
        queryKey: statusHandoffQueryKey(workspaceId, input),
      }),
    onSuccess: (result, input) =>
      client.setQueryData(statusHandoffQueryKey(workspaceId, input), result),
  });
  const [pendingDraft, setDraft] = useState<Draft | null>(null);
  const draft = pendingDraft?.statusId === statusId ? pendingDraft : null;
  const baseline = query.data?.configuration;
  const configuration = draft?.configuration ?? baseline;
  const mutationForStatus = save.variables?.statusId === statusId;
  const dirty = Boolean(
    draft &&
    baseline &&
    (editableFields.some(
      (field) => draft.configuration[field] !== baseline[field],
    ) ||
      (draft.configuration.channels ?? []).length !==
        (baseline.channels ?? []).length ||
      draft.configuration.channels?.some(
        (channel) => !baseline.channels?.includes(channel),
      )),
  );
  const conflict = Boolean(
    draft &&
    (draft.expected_revision !== query.data?.revision ||
      (mutationForStatus &&
        isAxiosError(save.error) &&
        save.error.response?.status === 409)),
  );

  function edit(patch: Partial<StatusHandoffConfiguration>) {
    if (!configuration || !query.data) return;
    save.reset();
    setDraft({
      statusId,
      expected_revision: draft?.expected_revision ?? query.data.revision,
      configuration: { ...configuration, ...patch },
    });
  }

  function reset() {
    setDraft(null);
    save.reset();
  }

  async function submit(configuration: StatusHandoffConfiguration) {
    if (!draft || !dirty || conflict || save.isPending) return;
    try {
      await save.mutateAsync({
        ...draft,
        funnelId,
        workspaceId,
        configuration,
      });
      setDraft((current) => (current === draft ? null : current));
    } catch {
      // Preserve the draft so the owner can retry or copy their changes.
    }
  }

  async function reload() {
    const result = await query.refetch();
    if (result.isSuccess) reset();
  }

  return {
    configuration,
    conflict,
    dirty,
    edit,
    loadError: query.isError && !query.data,
    reload,
    reloading: query.isFetching,
    reset,
    saveError: mutationForStatus && save.isError,
    saved: mutationForStatus && save.isSuccess && !dirty,
    saving: mutationForStatus && save.isPending,
    submit,
  };
}
