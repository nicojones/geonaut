"use client";

import { Button } from "@mui/joy";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { KeyboardEvent, MouseEvent, useCallback } from "react";

import { useNotificationsContext } from "@/context";
import { useTagResponse } from "@/functions/selfies/use-tag-response.hook";
import { INotification } from "@/types";

interface NotificationTagRequestProps {
  notification: INotification;
}

// The row itself toggles read/unread on click
const stop = (e: MouseEvent): void => e.stopPropagation();

export const NotificationTagRequest = ({ notification: n }: NotificationTagRequestProps): JSX.Element => {
  const { refresh } = useNotificationsContext();
  const router = useRouter();
  const pathname = usePathname();
  const answer = useTagResponse(n.active_hash, useCallback(() => {
    refresh();
    // Fresh counts and co-authors on the page underneath. Not on the pending tags page, whose cards keep their
    // own answers and would lose them in a re-render.
    if (pathname !== "/dashboard/tags") {
      router.refresh();
    }
  }, [refresh, router, pathname]));
  const { pending, state } = answer;
  const confirming = state === "confirming-decline" || (state === "busy" && pending === "decline");

  const handleKeyDown = (e: KeyboardEvent): void => {
    if (e.key === "Escape" && state === "confirming-decline") {
      e.stopPropagation();
      answer.cancelDecline();
    }
  };

  return (
    <>
      <span className="text-sm">
        <Link href={`/u/${n.username}`} className="font-bold cursor-pointer hover:underline" onClick={stop}>{n.name}</Link>
        {" "}says you were there:{" "}
        {/* Until they say yes, a private post is hidden from the person tagged on it: its page would be "not found".
            The pending tags page shows the request like the post. */}
        <Link
          href={state === "approved" ? `/s/${n.active_hash}` : "/dashboard/tags"}
          className="font-bold cursor-pointer hover:underline"
          onClick={stop}
        >{n.title}
        </Link>
      </span>
      {
        state === "approved" &&
        <span className="text-xs">
          on your profile now
          {" "}<Link href={`/s/${n.active_hash}`} className="is-link ml-1" onClick={stop}>view post</Link>
        </span>
      }
      {
        state === "declined" &&
        <span className="text-xs opacity-70">declined</span>
      }
      {
        !(state === "approved" || state === "declined") &&
        <span className="flex flex-col space-y-2" aria-live="polite" onClick={stop} onKeyDown={handleKeyDown}>
          {
            confirming &&
            <span className="text-xs font-bold">decline? {n.name} can&apos;t tag you on this post again.</span>
          }
          <span className="flex space-x-2">
            {
              confirming
                ? (
                  <>
                    <Button
                      ref={answer.keepRef}
                      size="sm"
                      variant="outlined"
                      color="neutral"
                      disabled={state === "busy"}
                      onClick={answer.cancelDecline}
                    >keep it
                    </Button>
                    <Button size="sm" variant="solid" color="neutral" loading={state === "busy"} onClick={answer.decline}>decline</Button>
                  </>
                )
                : (
                  <>
                    <Button
                      ref={answer.askRef}
                      size="sm"
                      variant="outlined"
                      color="neutral"
                      disabled={state === "busy"}
                      onClick={answer.askDecline}
                    >not me
                    </Button>
                    <Button size="sm" variant="solid" loading={state === "busy"} onClick={answer.approve}>yes, i was there</Button>
                  </>
                )
            }
          </span>
        </span>
      }
    </>
  );
};
