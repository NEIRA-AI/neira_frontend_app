import { useEffect, useRef, useState } from "react";

import { ROUTES } from "@/shared/config/routes";

import { startAmoCrmOAuth, type AmoCrmOAuthStart } from "../api/amocrm-api";

const amoOrigin = "https://www.amocrm.ru";
const amoOriginPattern = /^https:\/\/(?:[a-z0-9-]+\.)?amocrm\.ru$/i;
// The consent page's image policy blocks the cabinet's logo domain.
const amoConsentLogo = `${amoOrigin}/static/assets/oauth/default_logo.jpg`;

type AuthorizationState =
  | "idle"
  | "starting"
  | "waiting"
  | "blocked"
  | "failed"
  | "cancelled"
  | "denied";

function authorizationUrl(start: AmoCrmOAuthStart) {
  const url = new URL("/oauth/", amoOrigin);
  url.search = new URLSearchParams({
    state: start.state,
    mode: "popup",
    origin: new URL(ROUTES.TOOLS, window.location.origin).href,
    name: "NEIRA",
    description: "Интеграция amoCRM с NEIRA",
    redirect_uri: start.redirect_uri,
    secrets_uri: start.secrets_uri,
    logo: amoConsentLogo,
    "scopes[]": "crm",
  }).toString();
  return url.href;
}

function authorizationDestination(value: unknown, attempt: AmoCrmOAuthStart) {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    const params = url.searchParams;
    if (
      url.username ||
      url.password ||
      params.getAll("state").length !== 1 ||
      params.get("state") !== attempt.state
    )
      return null;

    const callback = new URL(attempt.redirect_uri);
    if (url.origin === callback.origin && url.pathname === callback.pathname) {
      // The verifier cookie belongs to the origin that started the attempt.
      const localCallback = new URL(window.location.origin);
      localCallback.pathname = callback.pathname;
      localCallback.search = url.search;
      return localCallback.href;
    }

    // amoCRM asks the opener to visit its code endpoint after granting consent.
    if (
      !amoOriginPattern.test(url.origin) ||
      url.pathname !== "/oauth2/auth_code" ||
      params.get("response_type") !== "code" ||
      params.get("redirect_uri") !== attempt.redirect_uri
    )
      return null;

    const destination = new URL(url.pathname, url.origin);
    for (const name of [
      "response_type",
      "client_id",
      "approved_code",
      "redirect_uri",
      "state",
    ]) {
      const values = params.getAll(name);
      if (values.length !== 1 || !values[0]) return null;
      destination.searchParams.set(name, values[0]);
    }
    destination.searchParams.set("mode", "popup");
    for (const scope of params.getAll("scope[]")) {
      destination.searchParams.append("scope[]", scope);
    }
    return destination.href;
  } catch {
    return null;
  }
}

export function useAmoCrmOAuth(workspaceId: string) {
  const [state, setState] = useState<AuthorizationState>("idle");
  const dispose = useRef<(() => void) | null>(null);

  useEffect(() => () => dispose.current?.(), []);

  async function connect() {
    if (dispose.current) return;
    const popup = window.open("about:blank", "", "popup,width=750,height=580");
    if (!popup) {
      setState("blocked");
      return;
    }

    setState("starting");
    let active = true;
    let attempt: AmoCrmOAuthStart | undefined;
    let closedAt: number | undefined;

    function cleanup() {
      active = false;
      window.removeEventListener("message", receive);
      window.clearInterval(timer);
      if (dispose.current === cleanup) dispose.current = null;
      if (!popup?.closed) popup?.close();
    }

    function receive(event: MessageEvent) {
      if (
        !attempt ||
        event.source !== popup ||
        !amoOriginPattern.test(event.origin)
      )
        return;

      const redirect = authorizationDestination(event.data?.url, attempt);
      if (redirect) {
        cleanup();
        window.location.assign(redirect);
      } else if (event.data?.error === "access_denied") {
        cleanup();
        setState("denied");
      }
    }

    const timer = window.setInterval(() => {
      if (!popup.closed) return;
      closedAt ??= Date.now();
      if (Date.now() - closedAt >= 800) {
        cleanup();
        setState("cancelled");
      }
    }, 250);
    dispose.current = cleanup;
    window.addEventListener("message", receive);

    try {
      const result = await startAmoCrmOAuth(workspaceId);
      if (!active || popup.closed) return;
      attempt = result;
      popup.location.replace(authorizationUrl(result));
      setState("waiting");
    } catch {
      if (!active) return;
      cleanup();
      setState("failed");
    }
  }

  return { connect, state };
}
