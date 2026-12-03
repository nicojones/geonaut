"use client";

import { Avatar, Button, Divider, Typography } from "@mui/joy";
import Cookies from "js-cookie";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { signInHref, signUpHref } from "@/functions";
import { IStorageKey } from "@/types";

interface FirstRunProps {
  /** nico's current avatar (user 1). */
  avatar?: string;
}

const STORY = [
  "in 2014 i packed my bags and went traveling. i decided to take one selfie a week, and one photo of what i saw.",
  "the trip ended, but the project never stopped. i've kept doing it since december 5th, 2014. it's the longest creative project of my life.",
  "thanks for stopping by. i hope it inspires you a little, too.",
];

const POINTS = [
  "geonaut is my small personal project, not a company.",
  "it's better with an account. you get your own profile and map, and you can follow people and see their private selfies.",
  "selfies are private by default. you choose which ones are public.",
  "when you sign up you follow me, so your feed isn't empty. unfollow any time.",
  "no marketing emails, ever. there haven't been any since 2014.",
];

/**
 * The page a logged-out visitor sees on their first visit to `/`: a note from nico, a nudge towards an account,
 * and an easy way past it. Shown once per browser: the `welcome-seen` cookie is set as soon as it renders.
 */
export const FirstRun = ({ avatar }: FirstRunProps): JSX.Element => {
  const router = useRouter();

  useEffect(() => {
    Cookies.set("welcome-seen" satisfies IStorageKey, "1", { expires: 365, sameSite: "lax" });
  }, []);

  const handleLookAround = (): void => {
    window.scrollTo({ top: 0 });
    router.refresh();
  };

  return (
    <main className="fill-screen flex justify-center px-4 pt-[calc(var(--header-height)+2.5rem)] pb-24">
      <article className="first-run-enter w-full max-w-[34rem]">
        <Avatar src={avatar} alt="nico" sx={{ width: 88, height: 88, mb: 3 }} />
        <Typography level="h2" component="h1" sx={{ mb: 2 }}>hi, i&apos;m nico.</Typography>
        <div className="space-y-4">
          {STORY.map(p => <Typography key={p} level="body-lg" sx={{ textWrap: "pretty" }}>{p}</Typography>)}
        </div>

        <Divider sx={{ my: 4 }} />

        <ul className="space-y-3">
          {
            POINTS.map(p => (
              <li key={p}>
                <Typography level="body-md" textColor="text.secondary" sx={{ textWrap: "pretty" }}>{p}</Typography>
              </li>
            ))
          }
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-4">
          <Button component={Link} href={signUpHref()} size="lg">create an account</Button>
          <Button component={Link} href={signInHref()} size="lg" variant="outlined" color="neutral">sign in</Button>
          <button
            type="button"
            onClick={handleLookAround}
            className="sm:ml-3 py-2 underline underline-offset-4 decoration-1 opacity-70 hover:opacity-100 transition-opacity"
          >
            just look around
          </button>
        </div>
      </article>
    </main>
  );
};
