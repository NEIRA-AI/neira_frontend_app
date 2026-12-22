export function wazzupDeliveryError(code: unknown) {
  switch (code) {
    case "wazzup_content_download":
      return "wazzupContentDownloadError";
    case "wazzup_content_type":
      return "wazzupContentTypeError";
    case "wazzup_content_size":
      return "wazzupContentSizeError";
    case "wazzup_transport":
      return "wazzupTransportError";
    default:
      return null;
  }
}
