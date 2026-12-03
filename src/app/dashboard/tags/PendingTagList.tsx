"use client";

import { Typography } from "@mui/joy";
import Link from "next/link";
import { useState } from "react";

import { IPendingTag } from "@/types";

import { PendingTagCard } from "./PendingTagCard";

interface PendingTagListProps {
  tags: IPendingTag[];
}

/**
 * The whole page inside the sheet. Keeps the tags as they were when the page loaded, so an answered card stays,
 * folded into its one-line answer, even if the route re-renders without it.
 */
export const PendingTagList = ({ tags: initialTags }: PendingTagListProps): JSX.Element => {
  const [tags] = useState<IPendingTag[]>(initialTags);

  return (
    <>
      <div className="flex flex-col space-y-2">
        <Typography level="h1" sx={{ width: "100%", textAlign: "center" }}>
          were you there?
        </Typography>
        {
          !!tags.length &&
          <Typography level="body-md" sx={{ textAlign: "center", opacity: 0.7, textWrap: "balance" }}>
            {
              tags.length === 1
                ? "1 post says you were. say yes and it shows on your profile too, and you can edit it."
                : `${tags.length} posts say you were. say yes and they show on your profile too, and you can edit them.`
            }
          </Typography>
        }
      </div>
      {
        tags.length
          ? (
            <div className="flex flex-col space-y-2">
              {tags.map(t => <PendingTagCard key={t.id} tag={t} />)}
            </div>
          )
          : (
            <div className="flex flex-col items-center space-y-3 py-10">
              <p className="text-inset-shadow">nothing waiting for you</p>
              <Link href="/dashboard" className="is-link text-sm">back to the dashboard</Link>
            </div>
          )
      }
    </>
  );
};
