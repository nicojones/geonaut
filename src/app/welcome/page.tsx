import { Metadata } from "next";

import { FirstRun } from "@/components/welcome";
import { dbGetUserInfo } from "@/db/db-get-user-info.query";

export const metadata: Metadata = {
  title: "welcome - geonaut",
  description: "geonaut is a small personal project by nico: one selfie a week, and one photo of what he saw.",
};

/** The first-run page, at its own address too. */
export default async function WelcomePage (): Promise<JSX.Element> {
  const nico = await dbGetUserInfo(1).catch(() => null);
  return <FirstRun avatar={nico?.avatar} />;
}
