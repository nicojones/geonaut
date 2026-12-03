import { Metadata } from "next";

import { SelfiePage } from "@/components";
import { EmptyState } from "@/components/generic";
import { dbGetFollowedSelfies } from "@/db/db-get-followed-selfies.query";
import { selfieResults } from "@/functions";
import { ISelfiesData } from "@/types";

export const metadata: Metadata = {
  title: "discover - geonaut",
  description: "latest posts by those you're interested in",
};

async function getDiscoverSelfies (start: number): Promise<ISelfiesData> {
  "use server";
  const result = await dbGetFollowedSelfies({ skip: start, limit: 10 });
  return selfieResults(result, 10, "discover");
}

export default async function DiscoverPage (): Promise<JSX.Element> {
  const selfiesData = await getDiscoverSelfies(0);

  return (
    <SelfiePage
      initialSelfies={selfiesData.selfies}
      header={selfiesData.title}
      fetcher={selfiesData.more ? getDiscoverSelfies : undefined}
      empty={
        <EmptyState
          title="nothing from people you follow yet"
          body="when they post, it shows up here."
          action={{ label: "browse users", href: "/users", kind: "link" }}
        />
      }
    />
  );
}
