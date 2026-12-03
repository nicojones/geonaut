import { Metadata } from "next";

import { SelfiePage } from "@/components";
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
      empty="no selfies from people you follow"
    />
  );
}
