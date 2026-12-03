/**
 * geonaut's one accent: terracotta, the warm opposite of the sky, sea and greenery in most selfies
 * (DESIGN.md). 500 is the solid button colour in both themes (white text 4.99:1); 300 is what Joy
 * uses for plain/link text in dark mode (5.64:1 on #323232). Same values as the iOS AccentColor.
 * Plain data, so the server layout can import it; the Joy theme is built in `JoyThemeProvider`.
 */
export const TERRACOTTA = {
  50: "#FCF3EE",
  100: "#F7E0D5",
  200: "#EFC0AA",
  300: "#E59A79",
  400: "#D9754C",
  500: "#B4532A",
  600: "#974422",
  700: "#7A361B",
  800: "#5E2A15",
  900: "#43200F",
} as const;
