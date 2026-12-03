"use client";

import { CssVarsProvider, extendTheme } from "@mui/joy";

import { TERRACOTTA } from "@/config/theme";
import { ComponentChildren, IMuiThemeType } from "@/types";

const theme = extendTheme({
  colorSchemes: {
    light: { palette: { primary: TERRACOTTA } },
    dark: { palette: { primary: TERRACOTTA } },
  },
});

interface JoyThemeProviderProps {
  defaultMode: IMuiThemeType | "system";
  children: ComponentChildren;
}

/**
 * Joy's provider with geonaut's theme (terracotta accent). A client component, because a Joy theme
 * holds functions and can't cross from the server layout.
 */
export const JoyThemeProvider = ({ children, defaultMode }: JoyThemeProviderProps): JSX.Element => (
  <CssVarsProvider theme={theme} defaultMode={defaultMode}>
    {children}
  </CssVarsProvider>
);
