import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useState } from "react";

import {
  getStatusFollowUp,
  saveStatusFollowUp,
  statusFollowUpQueryKey,
} from "../api/funnels-api";
import {
  getFollowUpTotalDelay,
  hasEmptyFollowUpStep,
  toFollowUpConfiguration,
  toFollowUpDraft,
  type FollowUpConfigurationDraft,
} from "./follow-up-draft";

type Draft = {
  statusId: string;
  revision: number;
  configurations: FollowUpConfigurationDraft[];
};

export function useStatusFollowUp({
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
  const key = statusFollowUpQueryKey(workspaceId, { funnelId, statusId });
  const query = useQuery({
    queryKey: key,
    queryFn: ({ signal }) =>
      getStatusFollowUp(workspaceId, { funnelId, statusId }, signal),
    enabled: active,
  });
  const save = useMutation({
    mutationFn: saveStatusFollowUp,
    onMutate: (input) =>
      client.cancelQueries({
        queryKey: statusFollowUpQueryKey(workspaceId, input),
      }),
    onSuccess: (result, input) =>
      client.setQueryData(statusFollowUpQueryKey(workspaceId, input), result),
  });
  const [pendingDraft, setDraft] = useState<Draft | null>(null);
  const draft = pendingDraft?.statusId === statusId ? pendingDraft : null;
  const baseline = query.data?.configurations ?? [];
  const savedDraft = baseline.map(toFollowUpDraft);
  const configurations = draft?.configurations ?? savedDraft;
  const channels = query.data?.channels ?? [];
  const maxDelay = query.data?.max_delay_seconds ?? 0;
  const payload = configurations.map(toFollowUpConfiguration);
  const valid = configurations.every((item) => {
    const delay = getFollowUpTotalDelay(item.steps);
    const invalidWindow =
      item.useSendingWindow &&
      (!item.windowStart ||
        !item.windowEnd ||
        item.windowStart === item.windowEnd);
    return (
      delay !== null &&
      delay <= maxDelay &&
      !invalidWindow &&
      (!item.enabled ||
        (item.channels.length > 0 && !hasEmptyFollowUpStep(item.steps))) &&
      channels.every(
        (channel) =>
          channel.reply_window_seconds === null ||
          !item.channels.includes(channel.provider) ||
          delay < channel.reply_window_seconds,
      )
    );
  });
  const dirty = Boolean(
    draft && JSON.stringify(configurations) !== JSON.stringify(savedDraft),
  );
  const mutationForStatus = save.variables?.statusId === statusId;
  const conflict = Boolean(
    draft &&
    (draft.revision !== query.data?.revision ||
      (mutationForStatus &&
        isAxiosError(save.error) &&
        save.error.response?.status === 409)),
  );

  function edit(configurations: FollowUpConfigurationDraft[]) {
    if (!query.data || save.isPending) return;
    save.reset();
    setDraft({
      statusId,
      revision: draft?.revision ?? query.data.revision,
      configurations,
    });
  }

  function reset() {
    setDraft(null);
    save.reset();
  }

  async function submit() {
    if (!draft || !dirty || !valid || conflict || save.isPending) return;
    try {
      await save.mutateAsync({
        workspaceId,
        funnelId,
        statusId,
        expected_revision: draft.revision,
        configurations: payload,
      });
      setDraft((current) => (current === draft ? null : current));
    } catch {
      // Leave the draft available for retry.
    }
  }

  async function reload() {
    const result = await query.refetch();
    if (result.isSuccess) reset();
  }

  return {
    configurations,
    channels,
    conflict,
    dirty,
    edit,
    loaded: query.data !== undefined,
    loadError: query.isError && query.data === undefined,
    maxDelay,
    reload,
    reloading: query.isFetching,
    reset,
    saveError: mutationForStatus && save.isError,
    saved: mutationForStatus && save.isSuccess && !dirty,
    savedIds: new Set(baseline.map(({ id }) => id)),
    saving: mutationForStatus && save.isPending,
    submit,
    valid,
  };
}
