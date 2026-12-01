import { headers } from "next/headers";
import { SITE } from "./config";

// Absolute origin of the current request, so copied URLs match the host in use.
export async function baseUrl() {
  try {
    const h = await headers();
    const host = h.get("x-forwarded-host") || h.get("host");
    if (host) {
      const proto = h.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https");
      return `${proto}://${host}`;
    }
  } catch {
    // outside a request
  }
  return SITE.url;
}
