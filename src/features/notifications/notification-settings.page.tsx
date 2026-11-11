import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { useAuth } from "@/features/auth";
import { ROUTES } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";

import { useNotificationSettings } from "./model/use-notification-settings";
import { NotificationDeliveryForm } from "./ui/notification-delivery-form";
import { NotificationTelegramConnection } from "./ui/notification-telegram-connection";

function NotificationSettingsContent({ userId }: { userId: string }) {
  const { t } = useTranslation("notifications");
  const query = useNotificationSettings(userId);
  if (!query.data) {
    return query.isError ? (
      <div className="space-y-3 rounded-2xl border border-line bg-surface p-5">
        <p className="text-sm text-danger" role="alert">
          {t("settingsLoadError")}
        </p>
        <Button
          onClick={() => void query.refetch()}
          size="sm"
          variant="outline"
        >
          {t("retry")}
        </Button>
      </div>
    ) : (
      <p className="text-sm text-muted" role="status">
        {t("settingsLoading")}
      </p>
    );
  }
  return (
    <>
      <NotificationDeliveryForm
        onReload={async () => (await query.refetch()).isSuccess}
        settings={query.data}
        userId={userId}
      />
      <NotificationTelegramConnection
        telegram={query.data.telegram}
        userId={userId}
      />
    </>
  );
}

function NotificationSettingsPage() {
  const { t } = useTranslation("notifications");
  const { user } = useAuth();

  return (
    <div className="min-h-[calc(100dvh-4rem-var(--impersonation-banner-height,0px))] bg-page lg:min-h-[calc(100dvh-var(--impersonation-banner-height,0px))]">
      <header className="sticky top-16 z-20 border-b border-line bg-page lg:top-0">
        <div className="mx-auto flex min-h-20 max-w-6xl items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <Button
            asChild
            className="size-9 shrink-0 p-0"
            size="sm"
            variant="ghost"
          >
            <Link
              aria-label={t("backToNotifications")}
              to={ROUTES.NOTIFICATIONS}
            >
              <ArrowLeft aria-hidden="true" className="size-5" />
            </Link>
          </Button>
          <h1 className="text-xl font-bold text-ink sm:text-2xl">
            {t("settings")}
          </h1>
        </div>
      </header>
      <div className="mx-auto max-w-6xl space-y-4 px-4 pt-6 pb-10 sm:px-6 lg:px-8">
        {user?.impersonation ? (
          <p className="rounded-2xl border border-line bg-surface p-5 text-sm text-muted">
            {t("settingsImpersonation")}
          </p>
        ) : (
          user && <NotificationSettingsContent key={user.id} userId={user.id} />
        )}
      </div>
    </div>
  );
}

export const Component = NotificationSettingsPage;
