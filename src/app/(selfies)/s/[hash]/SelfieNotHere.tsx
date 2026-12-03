"use client";

import { EmptyState } from "@/components/generic";
import { useJwtTokenContext } from "@/context";
import { signInHref } from "@/functions";

interface SelfieNotHereProps {
  hash: string;
}

/**
 * A selfie that's missing or that the viewer may not see. Both look exactly the same, so this never confirms
 * that a private selfie exists. A guest can sign in and come straight back here.
 */
export const SelfieNotHere = ({ hash }: SelfieNotHereProps): JSX.Element => {
  const { isAuthed } = useJwtTokenContext();
  return (
    <div className="selfie-list pt-[calc(var(--header-height)+4rem)]">
      <EmptyState
        title="this selfie isn't here"
        body="it may have been deleted, or it isn't shared with you."
        action={
          isAuthed
            ? { label: "see all selfies", href: "/", kind: "link" }
            : { label: "sign in and try again", href: signInHref(`/s/${hash}`) }
        }
      />
    </div>
  );
};
