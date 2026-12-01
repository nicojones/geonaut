import { NextResponse } from "next/server";

/**
 * Links the GeoNaut iOS app (team 786FWZQC4W, bundle es.kupfer.geonaut) to this site so iOS
 * Password AutoFill offers the site's saved login inside the app's sign-in sheet.
 * Apple requires JSON served over HTTPS without redirects.
 */
export const GET = (): NextResponse => NextResponse.json({
  webcredentials: {
    apps: ["786FWZQC4W.es.kupfer.geonaut"],
  },
});
