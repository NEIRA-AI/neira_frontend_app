import { useMutation } from "@tanstack/react-query";

import { startGoogleCalendarOAuth } from "../api/tools-api";

export function useStartGoogleCalendarOAuth() {
  return useMutation({ mutationFn: startGoogleCalendarOAuth });
}
