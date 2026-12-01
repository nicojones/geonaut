import { CSSProperties } from "react";

/**
 * The selfie's two colours as CSS variables (`--selfie-me`, `--selfie-lc`).
 * Components draw the gradient with Tailwind classes, so its direction can follow the layout:
 * top to bottom while the photos are stacked, left to right once they sit side by side.
 */
export const selfieGradientVars = (meColor: string, lcColor: string): CSSProperties => {
  const vars: Record<`--${string}`, string> = { "--selfie-me": `rgb(${meColor})`, "--selfie-lc": `rgb(${lcColor})` };
  return vars;
};

export const selfieBoxShadowStyle = (color: string): string =>
  `0 1px 60px 20px rgb(${color})`;
