import { Metadata } from "next";
import { cookies } from "next/headers";

import { SelfiePage } from "@/components";
import { EmptyState, ListEnd } from "@/components/generic";
import { FirstRun } from "@/components/welcome";
import { dbGetSelfies } from "@/db/db-get-selfies.query";
import { dbGetUserInfo } from "@/db/db-get-user-info.query";
import { selfieResults, signInHref } from "@/functions";
import { getViewerId } from "@/functions/server/get-viewer-id.function";
import { isInApp } from "@/functions/server/is-in-app.function";
import { ISelfiesData, IStorageKey } from "@/types";

/** nico: his note is the first-run page. */
const NICO_USER_ID = 1;

export const metadata: Metadata = {
  title: "latest - geonaut",
  description: "the latest and greatest posts on the platform",
};

async function getHomeSelfies (start: number): Promise<ISelfiesData> {
  "use server";
  const result = await dbGetSelfies({ skip: start, limit: 10 });
  return selfieResults(result, 10);
}

/** A logged-out visitor's first visit, outside the iOS app's sheets. */
const isFirstVisit = (): boolean =>
  !cookies().get("token" satisfies IStorageKey)?.value &&
  !cookies().get("welcome-seen" satisfies IStorageKey)?.value &&
  !isInApp();

export default async function HomePage (): Promise<JSX.Element> {
  if (isFirstVisit()) {
    const nico = await dbGetUserInfo(NICO_USER_ID).catch(() => null);
    return <FirstRun avatar={nico?.avatar} />;
  }

  const isGuest = !(await getViewerId());
  const selfiesData = await getHomeSelfies(0);
  return (
    <SelfiePage
      initialSelfies={selfiesData.selfies}
      header="geonaut"
      fetcher={selfiesData.more ? getHomeSelfies : undefined}
      empty={
        isGuest
          ? (
            <EmptyState
              title="nothing public yet"
              body="most selfies here are private. people who follow their authors can see them."
              action={{ label: "sign in or create an account", href: signInHref() }}
            />
          )
          : (
            <EmptyState
              title="nothing public yet"
              body="selfies from people you follow are in discover."
              action={{ label: "see discover", href: "/discover", kind: "link" }}
            />
          )
      }
      end={isGuest ? <ListEnd text="that's everything public." action={{ label: "sign in to see more", href: signInHref() }} /> : undefined}
    />
  );
}
