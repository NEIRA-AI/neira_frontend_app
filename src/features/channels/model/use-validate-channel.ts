import { useMutation } from "@tanstack/react-query";

import {
  validateChannel,
  type ValidateChannelInput,
} from "../api/channels-api";

export function useValidateChannel(workspaceId: string) {
  return useMutation({
    mutationFn: (input: ValidateChannelInput) =>
      validateChannel(workspaceId, input),
    networkMode: "always",
    retry: false,
    gcTime: 0,
  });
}
