import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { useTestRun } from "../model/use-agent-test";
import { AgentRunDetails } from "./agent-run-details";

export function AgentTestRunDialog({
  agentId,
  onClose,
  runId,
  workspaceId,
}: {
  agentId: string;
  onClose: () => void;
  runId: string;
  workspaceId: string;
}) {
  const { t } = useTranslation("agents");
  const runQuery = useTestRun(workspaceId, agentId, runId);
  const run = runQuery.data;

  return (
    <Dialog.Root onOpenChange={(open) => !open && onClose()} open>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay backdrop-blur-[2px]" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-[640px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-surface p-5 text-ink shadow-xl outline-none sm:p-6">
          <Dialog.Close
            aria-label={t("chat.traceClose")}
            className="absolute top-4 right-4 grid size-8 cursor-pointer place-items-center rounded-lg text-muted hover:bg-subtle hover:text-ink"
          >
            <X aria-hidden="true" className="size-4" />
          </Dialog.Close>
          <Dialog.Title className="pr-10 text-lg font-semibold">
            {t("chat.runDetails")}
          </Dialog.Title>
          <Dialog.Description className="mt-1 text-sm text-muted">
            {t("chat.traceDescription")}
          </Dialog.Description>
          {runQuery.isPending && (
            <p className="mt-5 text-sm text-muted">{t("chat.traceLoading")}</p>
          )}
          {runQuery.isError && (
            <div className="mt-5 text-sm text-danger" role="alert">
              <p>{t("chat.traceError")}</p>
              <Button
                className="mt-3"
                onClick={() => void runQuery.refetch()}
                size="sm"
                variant="outline"
              >
                {t("chat.retry")}
              </Button>
            </div>
          )}
          {run && (
            <div className="mt-5">
              <AgentRunDetails run={run} />
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
