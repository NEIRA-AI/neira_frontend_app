import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";

import type { TokenChannelProvider } from "../api/channels-api";
import { tokenProviderFields } from "../model/channel-presentation";

export function ConnectGuideDrawer({
  provider,
  open,
  onOpenChange,
  trigger,
}: {
  provider: TokenChannelProvider | "whatsapp_wazzup" | "instagram_official";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: ReactElement;
}) {
  const { t } = useTranslation("channels");
  const { guide, steps } =
    provider === "whatsapp_wazzup"
      ? ({
          guide: "guideTitleWazzup",
          steps: [
            "guideWazzup1",
            "guideWazzup2",
            "guideWazzup3",
            "guideWazzup4",
          ],
        } as const)
      : provider === "instagram_official"
        ? ({
            guide: "guideTitleInstagram",
            steps: [
              "guideInstagram1",
              "guideInstagram2",
              "guideInstagram3",
              "guideInstagram4",
            ],
          } as const)
        : tokenProviderFields[provider];
  const title = t(guide);
  const warnings = {
    whatsapp_wazzup: [t("guideWazzupWarning")],
    instagram_official: [
      t("guideInstagramKazakhstanNotice"),
      t("guideInstagramRussiaNotice"),
    ],
  };

  return (
    <Dialog.Root onOpenChange={onOpenChange} open={open}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-overlay" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex h-dvh w-full max-w-[440px] flex-col bg-surface text-ink shadow-xl outline-none sm:inset-y-5 sm:right-5 sm:h-[calc(100dvh-40px)] sm:rounded-2xl">
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-6">
            <Dialog.Title className="text-lg font-semibold leading-tight">
              {title}
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                aria-label={t("closeGuide")}
                className="flex size-8 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
                type="button"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">{title}</Dialog.Description>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-6">
            <ol className="space-y-6">
              {steps.map((step, index) => (
                <li className="flex gap-4" key={step}>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand">
                    {index + 1}
                  </span>
                  <p className="min-w-0 pt-1 text-sm leading-relaxed text-muted">
                    {t(step)}
                    {provider === "instagram_official" && index === 0 && (
                      <>
                        {" "}
                        <a
                          className="text-brand underline underline-offset-2 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-brand"
                          href="https://www.facebook.com/business/help/502981923235522"
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          {t("guideInstagramProfileLink")}
                        </a>
                      </>
                    )}
                  </p>
                </li>
              ))}
            </ol>
            {(provider === "whatsapp_wazzup" ||
              provider === "instagram_official") && (
              <div className="mt-6 rounded-xl bg-warning-soft px-4 py-3 text-sm text-warning-ink">
                <p className="font-semibold">{t("guideImportant")}</p>
                <div className="mt-1 space-y-2 leading-relaxed">
                  {warnings[provider].map((notice) => (
                    <p key={notice}>{notice}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
