import { Metadata } from "next";

import { SelfiePage } from "@/components";
import { EmptyState } from "@/components/generic";
import { dbGetLovedSelfies } from "@/db/db-get-loved-selfies.query";
import { selfieResults } from "@/functions";
import { ISelfiesData } from "@/types";

export const metadata: Metadata = {
  title: "loves - geonaut",
  description: "posts you love",
};

async function getLovedSelfies (start: number): Promise<ISelfiesData> {
  "use server";
  const result = await dbGetLovedSelfies({ skip: start, limit: 10 });
  return selfieResults(result, 10, "loved");
}

export default async function LovesPage (): Promise<JSX.Element> {
  const selfiesData = await getLovedSelfies(0);

  return (
    <SelfiePage
      initialSelfies={selfiesData.selfies}
      header={selfiesData.title}
      fetcher={selfiesData.more ? getLovedSelfies : undefined}
      empty={
        <EmptyState
          title="nothing loved yet"
          body="tap the heart on a selfie to keep it here."
        />
      }
    />
  );
}
