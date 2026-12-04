import { Metadata } from "next";

import { SelfiePage } from "@/components";
import { EmptyState, ListEnd } from "@/components/generic";
import { dbGetSelfies } from "@/db/db-get-selfies.query";
import { selfieResults, signInHref } from "@/functions";
import { getViewerId } from "@/functions/server/get-viewer-id.function";
import { ISelfiesData } from "@/types";

export const metadata: Metadata = {
  title: "explore - geonaut",
  description: "everything you can see, from people you follow or not",
};

async function getExploreSelfies (start: number): Promise<ISelfiesData> {
  "use server";
  const result = await dbGetSelfies({ skip: start, limit: 10 });
  return selfieResults(result, 10);
}

export default async function ExplorePage (): Promise<JSX.Element> {
  const isGuest = !(await getViewerId());
  const selfiesData = await getExploreSelfies(0);
  return (
    <SelfiePage
      initialSelfies={selfiesData.selfies}
      header="explore"
      fetcher={selfiesData.more ? getExploreSelfies : undefined}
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
              title="nothing here yet"
              body="posts you can see show up here."
              action={{ label: "browse users", href: "/users", kind: "link" }}
            />
          )
      }
      end={isGuest ? <ListEnd text="that's everything public." action={{ label: "sign in to see more", href: signInHref() }} /> : undefined}
    />
  );
}
