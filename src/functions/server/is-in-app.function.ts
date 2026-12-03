import { headers } from "next/headers";

/**
 * The GeoNaut iOS app shows some pages (sign-in, upload, edit) in a sheet and adds `GeoNautApp` to
 * its user agent. There the site's header, menu and footer are hidden, so the sheet can't be used
 * to browse the rest of the site.
 */
export const isInApp = (): boolean => /\bGeoNautApp\//.test(headers().get("user-agent") ?? "");
