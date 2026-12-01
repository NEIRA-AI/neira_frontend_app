import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useRef } from "react";

import {
  createBillingInvoiceRequest,
  type InvoiceRequestInput,
} from "../api/billing-api";

export type InvoiceRequestDraft = Omit<InvoiceRequestInput, "request_id">;

export function isInvoiceRequestConflict(error: unknown) {
  return (
    isAxiosError<{ detail?: { code?: string } }>(error) &&
    error.response?.data?.detail?.code ===
      "billing_invoice_idempotency_conflict"
  );
}

export function useInvoiceRequest(workspaceId: string) {
  const attempts = useRef(new Map<string, string>());

  return useMutation({
    mutationFn: async (draft: InvoiceRequestDraft) => {
      const key = JSON.stringify([
        workspaceId,
        draft.contacts,
        draft.duration_days,
        draft.email,
        draft.phone,
        draft.telegram ?? null,
      ]);
      const requestId = attempts.current.get(key) ?? crypto.randomUUID();
      attempts.current.set(key, requestId);
      try {
        const response = await createBillingInvoiceRequest(workspaceId, {
          ...draft,
          request_id: requestId,
        });
        attempts.current.delete(key);
        return response;
      } catch (error) {
        if (isInvoiceRequestConflict(error)) attempts.current.delete(key);
        throw error;
      }
    },
  });
}
