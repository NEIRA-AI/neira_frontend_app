import { isAxiosError } from "axios";

export function isAIConflict(error: unknown) {
  return isAxiosError(error) && error.response?.status === 409;
}

export function isAILocked(error: unknown) {
  return (
    isAxiosError(error) && [401, 403].includes(error.response?.status ?? 0)
  );
}
