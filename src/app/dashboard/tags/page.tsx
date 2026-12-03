import { Metadata } from "next";

import { DashboardSheet } from "@/components/generic";
import { serverFetch } from "@/functions/server/server-fetch.function";
import { IPendingTag } from "@/types";

import { PendingTagList } from "./PendingTagList";

export const metadata: Metadata = {
  title: "were you there? - geonaut",
};

const getPendingTags = (): Promise<{ tags: IPendingTag[]; }> =>
  serverFetch<{ tags: IPendingTag[]; }, any>({
    url: "/api/selfie/authors/pending",
    method: "POST",
    cache: "no-store",
  });

export default async function PendingTagsPage (): Promise<JSX.Element> {
  const { tags } = await getPendingTags();

  return (
    <DashboardSheet>
      <PendingTagList tags={tags} />
    </DashboardSheet>
  );
}
