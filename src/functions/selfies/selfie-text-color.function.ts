import { ISelfie } from "@/types";

import { selfieColors, selfieInk } from "./selfie-styles.function";

/**
 * Text colour over the "me" (or landscape) end of the selfie's gradient. Without colours there is no gradient, so the
 * text keeps the page's own colour.
 */
export const selfieTextColor = (
  selfie: Pick<ISelfie, "me_color" | "lc_color" | "me_brightness" | "lc_brightness">,
  type: "me" | "lc" = "me",
): string => {
  const colors = selfieColors(selfie);
  return colors ? selfieInk(colors[type]) : "inherit";
};
