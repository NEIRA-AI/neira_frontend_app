import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from "react-router";

import { ROUTES, agentPreviewDetailsPath } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Select } from "@/shared/ui/select";

import { AgentsPreviewPage } from "./agents-preview.page";
import { useAgentsPreviewStore } from "./model/preview-store";

const modelOptions = [
  { value: "Gemini 2.5 Flash", label: "Gemini 2.5 Flash" },
  { value: "Gemini 3 Flash Preview", label: "Gemini 3 Flash Preview" },
  { value: "GPT-4.1 mini", label: "GPT-4.1 mini" },
] as const;

function CreateAgentPreviewPage() {
  const { t } = useTranslation("agentsPreview");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { createAgent } = useAgentsPreviewStore();
  const template = searchParams.get("template") ?? "";
  const templateName =
    template === "instagram"
      ? t("templateAgentInstagram")
      : template === "facebook"
        ? t("templateAgentFacebook")
        : template === "telegram"
          ? t("templateAgentTelegram")
          : "";
  const [name, setName] = useState(templateName);
  const [model, setModel] = useState("Gemini 2.5 Flash");
  const [description, setDescription] = useState("");
  const [showNameError, setShowNameError] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  function close() {
    navigate(ROUTES.AGENTS_PREVIEW);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setShowNameError(true);
      nameInputRef.current?.focus();
      return;
    }

    const agent = createAgent({
      name: trimmedName,
      model,
      description: description.trim(),
      role: t("defaultRole"),
    });
    navigate(agentPreviewDetailsPath(agent.id));
  }

  return (
    <>
      <AgentsPreviewPage />
      <Dialog.Root onOpenChange={(open) => !open && close()} open>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100vw-32px)] max-w-[356px] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-surface p-6 text-ink shadow-2xl outline-none">
            <Dialog.Close asChild>
              <button
                aria-label={t("cancel")}
                className="absolute right-3 top-3 flex size-7 items-center justify-center rounded-lg text-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
                type="button"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </Dialog.Close>

            <Dialog.Title className="pr-6 text-base font-semibold">
              {t("createTitle")}
            </Dialog.Title>
            <Dialog.Description className="mt-1 text-xs text-muted">
              {t("createSubtitle")}
            </Dialog.Description>

            <form className="mt-5 space-y-2.5" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="preview-agent-name">
                {t("name")}
              </label>
              <Input
                aria-invalid={showNameError}
                autoFocus
                className="min-h-9 rounded-lg border-transparent bg-subtle px-3 text-xs"
                id="preview-agent-name"
                onChange={(event) => {
                  setName(event.target.value);
                  if (showNameError) setShowNameError(false);
                }}
                placeholder={t("name")}
                ref={nameInputRef}
                value={name}
              />
              {showNameError && (
                <p className="text-xs text-danger" role="alert">
                  {t("nameRequired")}
                </p>
              )}

              <div className="relative">
                <label
                  className="pointer-events-none absolute left-3 top-1 z-10 text-[10px] text-muted"
                  htmlFor="preview-agent-model"
                >
                  {t("model")}
                </label>
                <Select
                  ariaLabel={t("model")}
                  className="min-h-9 w-full rounded-lg border-transparent bg-subtle px-3 pt-3 text-xs"
                  id="preview-agent-model"
                  onValueChange={setModel}
                  options={modelOptions}
                  value={model}
                />
              </div>

              <label className="sr-only" htmlFor="preview-agent-description">
                {t("description")}
              </label>
              <Input
                className="min-h-9 rounded-lg border-transparent bg-subtle px-3 text-xs"
                id="preview-agent-description"
                onChange={(event) => setDescription(event.target.value)}
                placeholder={t("description")}
                value={description}
              />

              <div className="flex justify-end pt-3">
                <Button
                  className="min-h-9 rounded-lg px-6 text-xs"
                  type="submit"
                >
                  {t("create")}
                </Button>
              </div>
            </form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

export const Component = CreateAgentPreviewPage;
