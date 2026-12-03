import { CSSProperties } from "react";

import { COLORS } from "@/config";
import { ISelfie } from "@/types";

/** One end of a selfie's gradient: an `"r,g,b"` colour and how bright that photo is (0–255). */
export interface ISelfieColorEnd {
  rgb: string;
  brightness: number;
}

export interface ISelfieColors {
  me: ISelfieColorEnd;
  lc: ISelfieColorEnd;
}

const RGB = /^\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*$/;

/**
 * The selfie's two colours, or null when it has none.
 * Some old rows have only one of them: the other is an empty string with brightness 0. The missing end borrows the
 * other end's colour and brightness, so the card gets a background and text that reads on it (with an empty colour
 * the gradient is invalid CSS and the 0 brightness asks for light text: white on white). Same rule as the app's
 * SelfieColors.swift.
 */
export const selfieColors = (
  selfie: Pick<ISelfie, "me_color" | "lc_color" | "me_brightness" | "lc_brightness">,
): ISelfieColors | null => {
  const me: ISelfieColorEnd | null = RGB.test(selfie.me_color ?? "") ? { rgb: selfie.me_color, brightness: selfie.me_brightness } : null;
  const lc: ISelfieColorEnd | null = RGB.test(selfie.lc_color ?? "") ? { rgb: selfie.lc_color, brightness: selfie.lc_brightness } : null;
  if (me && lc) {
    return { me, lc };
  }
  const only = me ?? lc;
  return only ? { me: only, lc: only } : null;
};

/** Light text below 120, dark text above, for text drawn over that end of the gradient. */
export const selfieInk = (end: ISelfieColorEnd): string =>
  end.brightness < 120 ? COLORS.whiteText : COLORS.darkText;

/**
 * The selfie's two colours as CSS variables (`--selfie-me`, `--selfie-lc`).
 * Components draw the gradient with Tailwind classes, so its direction can follow the layout:
 * top to bottom while the photos are stacked, left to right once they sit side by side.
 * Without colours there are no variables, so no gradient is drawn.
 */
export const selfieGradientVars = (colors: ISelfieColors | null): CSSProperties => {
  if (!colors) {
    return {};
  }
  const vars: Record<`--${string}`, string> = { "--selfie-me": `rgb(${colors.me.rgb})`, "--selfie-lc": `rgb(${colors.lc.rgb})` };
  return vars;
};

export const selfieBoxShadowStyle = (color: string): string =>
  `0 1px 60px 20px rgb(${color})`;
