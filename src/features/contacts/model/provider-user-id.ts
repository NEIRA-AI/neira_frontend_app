import type { ContactDetail } from "../api/contacts-api";

export function providerUserId(identity: ContactDetail["identities"][number]) {
  if (identity.provider === "instagram_official") {
    return (
      /^\d+:(\d+)$/.exec(identity.external_user_id)?.[1] ??
      identity.external_user_id
    );
  }
  return identity.external_user_id;
}
