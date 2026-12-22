import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import {
  amoCrmPipelinesKey,
  amoCrmRuleKey,
  getAmoCrmPipelines,
  getAmoCrmRule,
  removeAmoCrmRule,
  saveAmoCrmRule,
  useAmoCrmConnection,
  type AmoCrmRuleInput,
} from "@/features/tools";

export function useAmoCrmRule({
  active,
  funnelId,
  isEntry,
  statusId,
  workspaceId,
}: {
  active: boolean;
  funnelId: string;
  isEntry: boolean;
  statusId: string;
  workspaceId: string;
}) {
  const client = useQueryClient();
  const connection = useAmoCrmConnection(workspaceId, active);
  const connected = Boolean(
    connection.data?.configured &&
    connection.data.account &&
    !connection.data.reconnect_required,
  );
  const key = amoCrmRuleKey(workspaceId, funnelId, statusId);
  const rule = useQuery({
    queryKey: key,
    queryFn: ({ signal }) =>
      getAmoCrmRule(workspaceId, funnelId, statusId, signal),
    enabled: active,
    retry: false,
  });
  const pipelines = useQuery({
    queryKey: amoCrmPipelinesKey(workspaceId),
    queryFn: ({ signal }) => getAmoCrmPipelines(workspaceId, signal),
    enabled: active && connected,
    retry: false,
  });
  const [pendingDraft, setDraft] = useState<{
    statusId: string;
    target: AmoCrmRuleInput;
  } | null>(null);
  const draft = pendingDraft?.statusId === statusId ? pendingDraft : null;
  const saved = rule.data?.rule;
  const target = draft?.target ?? saved;
  const pipeline = pipelines.data?.pipelines.find(
    (item) => item.id === target?.pipeline_id,
  );
  const destination = pipeline?.statuses.find(
    (item) => item.id === target?.status_id,
  );
  const dirty = Boolean(
    draft &&
    (target?.pipeline_id !== (saved?.pipeline_id ?? 0) ||
      target?.status_id !== (saved?.status_id ?? 0) ||
      (isEntry &&
        Boolean(target?.create_on_entry) !== Boolean(saved?.create_on_entry))),
  );
  const change = useMutation({
    mutationFn: async ({
      statusId: id,
      target: values,
    }: {
      statusId: string;
      target: AmoCrmRuleInput | null;
    }) => {
      if (values) return saveAmoCrmRule(workspaceId, funnelId, id, values);
      await removeAmoCrmRule(workspaceId, funnelId, id);
      return { rule: null };
    },
    onMutate: ({ statusId: id }) =>
      client.cancelQueries({
        queryKey: amoCrmRuleKey(workspaceId, funnelId, id),
      }),
    onSuccess: (result, { statusId: id }) => {
      client.setQueryData(amoCrmRuleKey(workspaceId, funnelId, id), result);
      setDraft((current) => (current?.statusId === id ? null : current));
    },
  });
  const currentMutation = change.variables?.statusId === statusId;
  const busy = currentMutation && change.isPending;

  function edit(values: Partial<AmoCrmRuleInput>) {
    change.reset();
    setDraft({
      statusId,
      target: {
        pipeline_id: 0,
        status_id: 0,
        create_on_entry: false,
        ...target,
        ...values,
      },
    });
  }

  function reset() {
    change.reset();
    setDraft(null);
  }

  function submit() {
    if (busy || !connected || !dirty || !draft || !destination) return;
    change.mutate({
      statusId,
      target: {
        pipeline_id: draft.target.pipeline_id,
        status_id: draft.target.status_id,
        create_on_entry: isEntry && Boolean(draft.target.create_on_entry),
      },
    });
  }

  function remove(onSuccess: () => void) {
    if (busy || !saved) return;
    change.mutate({ statusId, target: null }, { onSuccess });
  }

  return {
    busy,
    connected,
    connection,
    destination,
    dirty,
    edit,
    error: currentMutation && change.isError,
    pipeline,
    pipelines,
    remove,
    reset,
    rule,
    saved: currentMutation && change.isSuccess && !dirty,
    submit,
    target,
  };
}
