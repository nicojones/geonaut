"use client";

import { UserIcon } from "@heroicons/react/16/solid";
import { Typography } from "@mui/joy";
import Link from "next/link";

import { useJwtTokenContext } from "@/context";
import { IClassName, ISelfie } from "@/types";

interface SelfieUserCardProps extends IClassName {
  readonly selfie: Pick<ISelfie, "username" | "name">;
}

/**
 * A user search hit with no selfie the viewer may see: the person only, no photo. Following them reveals
 * their private selfies. Square, like a selfie card.
 */
export const SelfieUserCard = ({ className = "", selfie }: SelfieUserCardProps): JSX.Element => {
  const { isAuthed } = useJwtTokenContext();
  return (
    <Link
      href={`/u/${selfie.username}`}
      className={`flex items-center space-x-4 p-4 max-w-full bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 transition-colors ${className}`}
    >
      <UserIcon className="size-10 shrink-0 opacity-60" />
      <div className="flex flex-col min-w-0">
        <Typography level="h3">{selfie.name || selfie.username}</Typography>
        <Typography level="body-md">@{selfie.username}</Typography>
        <Typography level="body-sm" textColor="text.secondary">
          {
            isAuthed
              ? "no selfies you can see yet. follow to see their private ones."
              : "no public selfies. sign in and follow to see their private ones."
          }
        </Typography>
      </div>
    </Link>
  );
};
