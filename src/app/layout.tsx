import "./globals.css";

import type { Metadata } from "next";
import { cookies } from "next/headers";
import NextTopLoader from "nextjs-toploader";

import { HeaderAndDrawer } from "@/components";
import { Footer, JoyThemeProvider, SystemModeColorCookie } from "@/components/generic";
import { Toaster } from "@/components/shadcn";
import { TERRACOTTA } from "@/config/theme";
import { JwtTokenContextWrapper } from "@/context";
import { getUserFromJwt } from "@/functions";
import { isInApp } from "@/functions/server/is-in-app.function";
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
        <JoyThemeProvider defaultMode={colorScheme ?? "system"}>
          {/* makes sure the color scheme is in sync with the device */}
          <SystemModeColorCookie />
          <NextTopLoader showSpinner={false} color={TERRACOTTA[500]} />
          <JwtTokenContextWrapper contextData={contextData}>
            {!inApp && <HeaderAndDrawer />}
            {children}
            <Toaster />
          </JwtTokenContextWrapper>
          {!inApp && <Footer />}
        </JoyThemeProvider>
      </body>
    </html>
  );
}
