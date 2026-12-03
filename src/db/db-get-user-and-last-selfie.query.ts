"use server";

import { userCardWithoutSelfie } from "@/functions/selfies/user-card-without-selfie.function";
import { getViewerId } from "@/functions/server/get-viewer-id.function";
import { ISelfie } from "@/types";

import { getDbConnection } from "./db.config";
import { canSeeSql } from "./selfie-authors.sql";

/**
 * A user (exact username, case-insensitive) with the latest selfie of theirs the viewer (from the cookie) may see.
 * When the viewer can see none, the user still comes back as a card without a photo (`hash` = ""), so people can
 * find an all-private account and follow it. null only when no such user exists.
 */
export const dbGetUserAndLastSelfie = async (username: string): Promise<ISelfie | null> => {
  "use server";

  const selfId = await getViewerId();
  const [connection, release] = await getDbConnection();

  const [results] = await connection.query(
    `
      SELECT
        s.*,
        IF(l.user_id = :selfId, 1, 0) AS love,
        IF(f.follower = :selfId, 1, 0) AS following,
        IF(:selfId > 0 AND s.user_id = :selfId, 'yes', 'no') AS is_owner,
        'user' AS 'type',
        COALESCE(lc.loves, 0) AS loves
      FROM selfies_with_user s
      LEFT JOIN love l ON (s.id = l.selfie_id AND :selfId = l.user_id)
      LEFT JOIN follow f ON (s.user_id = f.followed AND f.follower = :selfId)
      LEFT JOIN love_count lc ON lc.selfie_id = s.id
      WHERE LOWER(s.username) = LOWER(:username)
        AND ${canSeeSql("s", "selfId")}
      ORDER BY s.added_on DESC
      LIMIT 1
    `,
    { username, selfId },
  );

  if ((results as any[]).length) {
    release();
    return (results as ISelfie[])[0];
  }

  const [users] = await connection.query(
    "SELECT u.id, u.username, u.name FROM users u WHERE LOWER(u.username) = LOWER(:username) LIMIT 1",
    { username },
  );
  release();

  const user = (users as Array<{ id: number; username: string; name: string; }>)[0];
  return user ? userCardWithoutSelfie(user) : null;
};
