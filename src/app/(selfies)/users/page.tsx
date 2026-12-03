// "use client";

import { Metadata } from "next";

import { SelfiePage } from "@/components";
import { EmptyState } from "@/components/generic";
import { dbGetUsersWithLastSelfie } from "@/db/db-get-users-with-last-selfie.query";
import { selfieResults, signInHref } from "@/functions";
import { getViewerId } from "@/functions/server/get-viewer-id.function";
import { ISelfiesData } from "@/types";

export const metadata: Metadata = {
  title: "users - geonaut",
  description: "the latest and greatest from our users",
};

async function getLastSelfieOfUsers (start: number): Promise<ISelfiesData> {
  "use server";
  const result = await dbGetUsersWithLastSelfie({ skip: start, limit: 10 });
  return selfieResults(result, 10, "users");
}

export default async function UsersPage (): Promise<JSX.Element> {
  const isGuest = !(await getViewerId());
  const selfiesData = await getLastSelfieOfUsers(0);

  return (
    <SelfiePage
      initialSelfies={selfiesData.selfies}
      header={selfiesData.title}
      fetcher={selfiesData.more ? getLastSelfieOfUsers : undefined}
      empty={
        <EmptyState
          title="nobody's public yet"
          body="each person's latest public selfie shows up here."
          action={isGuest ? { label: "sign in or create an account", href: signInHref("/users") } : undefined}
        />
      }
    />
  );
}
