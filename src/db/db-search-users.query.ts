"use server";
import { getViewerId } from "@/functions/server/get-viewer-id.function";
import { ISelfieAuthor } from "@/types";

import { getDbConnection } from "./db.config";

/**
 * The user with exactly this username (case-insensitive, an optional leading "@" ignored), for the co-author picker.
 * No name or prefix matching, so the picker can't be used to list accounts. Never the viewer themselves.
 * Public profile fields only.
 */
export const dbSearchUsers = async (query: string): Promise<ISelfieAuthor[]> => {
  "use server";

  const q = query.trim().replace(/^@/, "").toLowerCase();
  if (!q) {
    return [];
  }
  const selfId = await getViewerId();

  const [connection, release] = await getDbConnection();
  const [results] = await connection.query(
    `
      SELECT u.id, u.username, u.name, u.profile_pic, u.profile_pic_default
      FROM users u
      WHERE LOWER(u.username) = :exact
        AND u.id <> :selfId
      LIMIT 1
    `,
    {
      exact: q,
      selfId,
    },
  );
  release();

  return (results as Array<ISelfieAuthor & { profile_pic: string | null; profile_pic_default: string | null; }>)
    .map(({ profile_pic: profilePic, profile_pic_default: profilePicDefault, ...u }) => ({
      ...u,
      avatar: profilePic
        ? `${process.env.NEXT_PUBLIC_RESOURCES_URL as string}/images/pictures/uploads/${profilePic}/mini_me.jpg`
        : `${process.env.NEXT_PUBLIC_FRONTEND_URL as string}/images/icons/default_profile/${profilePicDefault ?? ""}`,
    }));
};
