import "./globals.css";

import { CssVarsProvider } from "@mui/joy";
import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import NextTopLoader from "nextjs-toploader";

import { HeaderAndDrawer } from "@/components";
import { Footer, SystemModeColorCookie } from "@/components/generic";
import { Toaster } from "@/components/shadcn";
import { JwtTokenContextWrapper } from "@/context";
import { getUserFromJwt } from "@/functions";
import { IJwtContextAuthedOrAnonymous, IMuiThemeType, IStorageKey, IUserSettings } from "@/types";

export const metadata: Metadata = {
  title: "geonaut",
  description: "a unique travel blog",
};

const getAuthData = async (): Promise<IJwtContextAuthedOrAnonymous> => {
  const jwt: string | null = cookies().get("token" satisfies IStorageKey)?.value ?? null;
  const user: IUserSettings | null = getUserFromJwt(jwt);

  // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
  return {
    jwt,
    user,
    isAdmin: user?.username === "nico",
    isAuthed: !!user,
  } as IJwtContextAuthedOrAnonymous;
};

/**
 * The GeoNaut iOS app shows some pages (sign-in, upload, edit) in a sheet and adds `GeoNautApp` to
 * its user agent. There the site's header, menu and footer are hidden, so the sheet can't be used
 * to browse the rest of the site.
 */
const isInApp = (): boolean => /\bGeoNautApp\//.test(headers().get("user-agent") ?? "");

export default async function RootLayout ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): Promise<JSX.Element> {
  const contextData: IJwtContextAuthedOrAnonymous = await getAuthData();

  const colorScheme = cookies().get("theme" satisfies IStorageKey)?.value as IMuiThemeType | undefined;
  const inApp = isInApp();

  return (
    <html
      lang="en"
      suppressHydrationWarning={true}
      className={colorScheme}
      data-in-app={inApp || undefined}
    >
      <body className="fill-screen">
        <CssVarsProvider defaultMode={colorScheme ?? "system"} >
          {/* makes sure the color scheme is in sync with the device */}
          <SystemModeColorCookie />
          <NextTopLoader showSpinner={false} />
          <JwtTokenContextWrapper contextData={contextData}>
            {!inApp && <HeaderAndDrawer />}
            {children}
            <Toaster />
          </JwtTokenContextWrapper>
          {!inApp && <Footer />}
        </CssVarsProvider>
      </body>
    </html>
  );
}
