"use client";

import { CameraIcon, MapPinIcon } from "@heroicons/react/16/solid";
import { Typography } from "@mui/joy";
import classNames from "classnames";
import Image from "next/image";
import Link from "next/link";
import { CSSProperties, KeyboardEvent, useEffect, useRef } from "react";

import { SelfieAuthors } from "@/components/selfies/SelfieAuthors";
import { SelfieDate } from "@/components/selfies/SelfieDate";
import { useJwtTokenContext } from "@/context";
import { ISelfieColors, selfieBoxShadowStyle, selfieColors, selfieGradientVars, selfieInk, selfieLcImage, selfieMyImage, timeAgo } from "@/functions";
import { useTagResponse } from "@/functions/selfies/use-tag-response.hook";
import { IPendingTag } from "@/types";

import { TagAnswerButton } from "./TagAnswerButton";

const NO_COLORS: ISelfieColors = { me: { rgb: "128,128,128", brightness: 128 }, lc: { rgb: "128,128,128", brightness: 128 } };

interface PendingTagCardProps {
  tag: IPendingTag;
}

/**
 * A co-author request shown as the post itself: the feed postcard, with the question attached under the photos.
 * Once answered it folds into one line.
 */
export const PendingTagCard = ({ tag }: PendingTagCardProps): JSX.Element => {
  const { user } = useJwtTokenContext();
  const me: string | undefined = user?.username;
  const answer = useTagResponse(tag.active_hash);
  const { state, pending } = answer;
  const answered = state === "approved" || state === "declined";
  // While the decline is being sent the question stays on screen, with its button spinning
  const confirming = state === "confirming-decline" || (state === "busy" && pending === "decline");
  const inviter = tag.invited_by_name || `@${tag.invited_by_username}`;
  const titleId = `pending-tag-${tag.id}`;

  // The folded card keeps its height animating, so take it out of the tab order and the accessibility tree
  const foldRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    foldRef.current?.toggleAttribute("inert", answered);
  }, [answered]);

  const handleKeyDown = (e: KeyboardEvent): void => {
    if (e.key === "Escape" && state === "confirming-decline") {
      answer.cancelDecline();
    }
  };

  // The answer buttons are drawn in the card's own colours, so a post without any gets a plain grey card.
  const colors = selfieColors(tag) ?? NO_COLORS;
  const style: CSSProperties & Record<`--${string}`, string> = {
    ...selfieGradientVars(colors),
    "--card-lc": `rgb(${colors.lc.rgb})`,
    // Ink for text over each end of the gradient
    "--ink-me": selfieInk(colors.me),
    "--ink-lc": selfieInk(colors.lc),
    boxShadow: selfieBoxShadowStyle(colors.me.rgb),
  };

  return (
    <article aria-labelledby={titleId}>
      <div
        ref={foldRef}
        className={classNames(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          answered ? "grid-rows-[0fr] opacity-0 overflow-hidden" : "grid-rows-[1fr]",
        )}
      >
        {/* The gap to the next card lives inside the fold, so answered cards stack as a tight list of lines */}
        <div className="min-h-0 flex flex-col space-y-3 pb-16">
          <p className="text-sm">
            <Link href={`/u/${tag.invited_by_username}`} className="font-bold as-link">{inviter}</Link>
            {" "}says you were there{" "}
            <span className="opacity-60" title={tag.tagged_on}>{timeAgo(tag.tagged_on)}</span>
          </p>

          <div
            className={classNames(
              "flex flex-col max-w-full",
              // Same gradient as the feed card: down the stacked photos on phones, across them from md
              "bg-[linear-gradient(to_bottom,var(--selfie-me),var(--selfie-lc))]",
              "md:bg-[linear-gradient(to_right,var(--selfie-me),var(--selfie-lc))]",
            )}
            style={style}
          >
            <header className="flex flex-col md:flex-row justify-between gap-2 md:gap-4 p-4">
              <Link href={`/s/${tag.active_hash}`} className="flex flex-col as-link text-[color:var(--ink-me)]">
                <Typography id={titleId} level="h2" sx={{ color: "inherit" }}>{tag.title}</Typography>
                {!!tag.short_desc && <Typography level="h4" sx={{ color: "inherit", fontWeight: 400 }}>{tag.short_desc}</Typography>}
              </Link>
              <div className="flex flex-col text-base shrink-0 text-[color:var(--ink-me)] md:text-[color:var(--ink-lc)]">
                <SelfieDate icon={<CameraIcon className="size-4 shrink-0" />} label="taken" date={tag.selfie_date} isDate />
                {
                  !!tag.selfie_place &&
                  <span className="fric space-x-3">
                    <MapPinIcon className="size-4 shrink-0" />
                    <span>{tag.selfie_place}</span>
                  </span>
                }
              </div>
            </header>

            <Link href={`/s/${tag.active_hash}`} className="flex flex-col md:flex-row relative" tabIndex={-1}>
              <Image
                src={selfieMyImage(tag)}
                alt={`${tag.title}, the selfie`}
                // Phones: the selfie sits inside the landscape, bottom left. md up: side by side.
                className={classNames(
                  "absolute left-3 bottom-3 w-[35%] border-2 border-white shadow-lg",
                  "md:static md:w-1/2 md:border-0 md:shadow-none",
                )}
                width={1000}
                height={750}
                sizes="(max-width: 767px) 35vw, 50vw"
              />
              <Image
                src={selfieLcImage(tag)}
                alt={`${tag.title}, what they saw`}
                className="w-full md:w-1/2"
                width={1000}
                height={750}
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            </Link>

            <div
              className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 p-4"
              onKeyDown={handleKeyDown}
            >
              <p aria-live="polite" className="text-sm text-[color:var(--ink-lc)] md:text-[color:var(--ink-me)]">
                {
                  confirming
                    ? <span className="font-bold">decline? {inviter} can&apos;t tag you on this post again.</span>
                    : (
                      <span className="inline-flex flex-wrap gap-x-2">
                        <span className="opacity-80">will show as</span>
                        <SelfieAuthors selfie={{ username: tag.username, coauthors: me ? [{ username: me }] : [] }} />
                      </span>
                    )
                }
              </p>
              <div className="flex gap-2 ml-auto">
                {
                  confirming
                    ? (
                      <>
                        <TagAnswerButton buttonRef={answer.keepRef} disabled={state === "busy"} onClick={answer.cancelDecline}>
                          keep it
                        </TagAnswerButton>
                        <TagAnswerButton solid loading={state === "busy"} onClick={answer.decline}>decline</TagAnswerButton>
                      </>
                    )
                    : (
                      <>
                        <TagAnswerButton buttonRef={answer.askRef} disabled={state === "busy"} onClick={answer.askDecline}>
                          not me
                        </TagAnswerButton>
                        <TagAnswerButton solid loading={state === "busy"} onClick={answer.approve}>
                          yes, i was there
                        </TagAnswerButton>
                      </>
                    )
                }
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-live="polite"
        className={classNames(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          answered ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <p className="min-h-0 overflow-hidden text-sm">
          {
            state === "approved" &&
            <>
              on your profile now: <span className="font-bold">{tag.title}</span>
              {" "}<Link href={`/s/${tag.active_hash}`} className="is-link ml-2">view post</Link>
            </>
          }
          {
            state === "declined" &&
            <span className="opacity-70">declined: {tag.title}</span>
          }
        </p>
      </div>
    </article>
  );
};
