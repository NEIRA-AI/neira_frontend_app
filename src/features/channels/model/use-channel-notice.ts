import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router";

import type { ChannelNotice } from "./channel-notice";

type RouteNotice =
  | "connectSuccess"
  | "deleteSuccess"
  | "premiumReconnectSuccess"
  | "wazzupDeleteSuccess";

export function useChannelNotice(...routeNotices: RouteNotice[]) {
  const { t } = useTranslation("channels");
  const location = useLocation();
  const navigate = useNavigate();
  const routeNotice = routeNotices.find(
    (item) =>
      (location.state as { channelNotice?: string } | null)?.channelNotice ===
      item,
  );
  const [notice, setNotice] = useState<ChannelNotice>(() =>
    routeNotice ? { kind: "success", message: t(routeNotice) } : null,
  );

  useEffect(() => {
    if (routeNotice) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location.pathname, navigate, routeNotice]);

  const dismiss = useCallback(() => setNotice(null), []);
  return { notice, notify: setNotice, dismiss };
}
