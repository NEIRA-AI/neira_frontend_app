import { Boxes, GitPullRequest } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { Link, useSearchParams } from "react-router";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";

import { isAILocked } from "../api/ai-admin-errors";
import { isReplyCatalogModel } from "../model/model-eligibility";
import { useAICatalog } from "../model/use-ai-catalog";
import { useAISettings } from "../model/use-ai-settings";
import { AIDefaultsForm } from "./ai-defaults-form";
import { AIModelCatalog } from "./ai-model-catalog";
import { AIModelReplacement } from "./ai-model-replacement";

const sections = [
  { name: "replies", label: "agentSettingsNavigation", icon: Boxes },
  { name: "classification", label: "judgeNavigation", icon: GitPullRequest },
] as const;

const agentTabs = [
  { name: "replies", label: "agentParametersTab" },
  { name: "replacement", label: "replacement" },
] as const;

type AgentTab = (typeof agentTabs)[number]["name"];

export function AdminAIManagement({
  userId,
  onLock,
}: {
  userId: string;
  onLock: () => void;
}) {
  const { t } = useTranslation("adminConsole");
  const settings = useAISettings(userId);
  const catalog = useAICatalog(userId);
  const [search, setSearch] = useSearchParams();
  const sectionName = search.get("section");
  const isClassification = sectionName === "classification";
  const activeSection = isClassification ? "classification" : "replies";
  const activeTab = sectionName === "replacement" ? "replacement" : "replies";
  const repliesTab = useRef<HTMLButtonElement>(null);
  const replacementTab = useRef<HTMLButtonElement>(null);
  const catalogSection = useRef<HTMLDivElement>(null);
  const lock = isAILocked(settings.error) || isAILocked(catalog.error);
  const ready = Boolean(settings.data && catalog.data);

  useEffect(() => {
    if (lock) onLock();
  }, [lock, onLock]);

  useEffect(() => {
    if (ready && !lock && sectionName === "catalog") {
      catalogSection.current?.scrollIntoView();
    }
  }, [lock, ready, sectionName]);

  function sectionSearch(name: AgentTab | "classification") {
    const next = new URLSearchParams(search);
    if (name === "replies") next.delete("section");
    else next.set("section", name);
    return next;
  }

  function selectTab(tab: AgentTab) {
    if (tab !== activeTab)
      setSearch(sectionSearch(tab), { preventScrollReset: true });
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const tabByKey: Record<string, AgentTab> = {
      ArrowLeft: activeTab === "replies" ? "replacement" : "replies",
      ArrowRight: activeTab === "replies" ? "replacement" : "replies",
      Home: "replies",
      End: "replacement",
    };
    const nextTab = tabByKey[event.key];
    if (!nextTab) return;
    event.preventDefault();
    selectTab(nextTab);
    const nextTabRef = nextTab === "replies" ? repliesTab : replacementTab;
    nextTabRef.current?.focus();
  }

  async function reload() {
    const [current] = await Promise.all([
      settings.refetch(),
      catalog.refetch(),
    ]);
    return current.isSuccess ? current.data : undefined;
  }

  if (lock) return null;

  if (!settings.data || !catalog.data) {
    const failed = settings.isError || catalog.isError;
    return (
      <Card className="space-y-3 p-5 sm:p-6">
        <p
          className={failed ? "text-sm text-danger" : "text-sm text-muted"}
          role={failed ? "alert" : "status"}
        >
          {t(failed ? "ai.loadError" : "ai.loading")}
        </p>
        {failed && (
          <Button onClick={() => void reload()} variant="outline">
            {t("retry")}
          </Button>
        )}
      </Card>
    );
  }

  const models = catalog.data.models.toSorted(
    (a, b) =>
      Number(b.enabled) - Number(a.enabled) ||
      (a.effective_label ?? a.label).localeCompare(
        b.effective_label ?? b.label,
      ),
  );
  const replyModels = models.filter(isReplyCatalogModel);

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-6">
      <nav
        aria-label={t("ai.section")}
        className="grid grid-cols-2 gap-1 rounded-xl bg-subtle p-1.5 lg:sticky lg:top-5 lg:grid-cols-1"
      >
        {sections.map(({ name, label, icon: Icon }) => (
          <Link
            aria-current={activeSection === name ? "page" : undefined}
            className={cn(
              "flex min-h-11 items-center gap-2 rounded-lg px-2.5 py-2 text-sm leading-5 outline-none focus-visible:ring-2 focus-visible:ring-brand lg:px-3",
              activeSection === name
                ? "bg-surface font-semibold text-brand-strong"
                : "text-ink hover:bg-surface/75",
            )}
            key={name}
            to={{ search: sectionSearch(name).toString() }}
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            {t(`ai.${label}`)}
          </Link>
        ))}
      </nav>
      <div className="min-w-0 space-y-4">
        {(settings.isError || catalog.isError) && (
          <div
            className="flex flex-wrap items-center gap-2 text-sm text-danger"
            role="alert"
          >
            <p>{t("ai.loadError")}</p>
            <Button onClick={() => void reload()} size="sm" variant="ghost">
              {t("retry")}
            </Button>
          </div>
        )}
        <div className="space-y-4" hidden={isClassification}>
          <Card className="p-5 sm:p-6">
            <h2 className="text-xl font-semibold">{t("ai.agentDefaults")}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              {t("ai.agentDefaultsHint")}
            </p>
            <div
              aria-label={t("ai.agentSettingsTabs")}
              className="mt-5 flex flex-wrap gap-x-4 gap-y-1 border-b border-line sm:gap-x-6"
              role="tablist"
            >
              {agentTabs.map(({ name, label }) => (
                <button
                  aria-controls={`admin-settings-panel-${name}`}
                  aria-selected={activeTab === name}
                  className={cn(
                    "-mb-px min-h-11 cursor-pointer border-b-2 px-1 text-sm font-semibold transition-colors focus-visible:rounded-t-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                    activeTab === name
                      ? "border-brand text-ink"
                      : "border-transparent text-muted hover:text-ink",
                  )}
                  id={`admin-settings-tab-${name}`}
                  key={name}
                  onClick={() => selectTab(name)}
                  onKeyDown={handleTabKeyDown}
                  ref={name === "replies" ? repliesTab : replacementTab}
                  role="tab"
                  tabIndex={activeTab === name ? 0 : -1}
                  type="button"
                >
                  {t(`ai.${label}`)}
                </button>
              ))}
            </div>
            <div
              aria-labelledby="admin-settings-tab-replies"
              className="mt-5"
              hidden={activeTab !== "replies"}
              id="admin-settings-panel-replies"
              role="tabpanel"
              tabIndex={0}
            >
              <AIDefaultsForm
                models={replyModels}
                onReload={reload}
                scope="agent_defaults"
                settings={settings.data}
                embedded
                userId={userId}
              />
            </div>
            <div
              aria-labelledby="admin-settings-tab-replacement"
              className="mt-5"
              hidden={activeTab !== "replacement"}
              id="admin-settings-panel-replacement"
              role="tabpanel"
              tabIndex={0}
            >
              <AIModelReplacement
                initialSource=""
                models={replyModels}
                revision={catalog.data.revision}
                embedded
                userId={userId}
              />
            </div>
          </Card>
          <div className="scroll-mt-5" ref={catalogSection}>
            <AIModelCatalog
              models={replyModels}
              revision={catalog.data.revision}
              settings={settings.data}
              userId={userId}
            />
          </div>
        </div>
        <div hidden={!isClassification}>
          <AIDefaultsForm
            models={models}
            onReload={reload}
            scope="judge"
            settings={settings.data}
            userId={userId}
          />
        </div>
      </div>
    </div>
  );
}
