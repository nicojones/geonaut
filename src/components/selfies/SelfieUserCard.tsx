import { UserIcon } from "@heroicons/react/16/solid";
import { Typography } from "@mui/joy";
import Link from "next/link";

import { IClassName, ISelfie } from "@/types";

interface SelfieUserCardProps extends IClassName {
  readonly selfie: Pick<ISelfie, "username" | "name">;
}

/**
 * A user search hit with no selfie the viewer may see: the person only, no photo. Following them reveals
 * their private selfies.
 */
export const SelfieUserCard = ({ className = "", selfie }: SelfieUserCardProps): JSX.Element => (
  <Link
    href={`/u/${selfie.username}`}
    className={`flex items-center space-x-4 p-4 max-w-full bg-black/5 dark:bg-white/5 rounded hover:bg-black/10 ${className}`}
  >
    <UserIcon className="size-10 shrink-0 opacity-60" />
    <div className="flex flex-col min-w-0">
      <Typography level="h3">{selfie.name || selfie.username}</Typography>
      <Typography level="body-md">@{selfie.username}</Typography>
      <Typography level="body-sm" sx={{ opacity: 0.7 }}>no selfies you can see yet. follow to see their private ones.</Typography>
    </div>
  </Link>
);
