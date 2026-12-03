"use server";
import { getViewerId } from "@/functions/server/get-viewer-id.function";
import { IGetSelfiesOptions, ISelfie } from "@/types";

import { getDbConnection } from "./db.config";
import { attachCoauthors, canSeeSql } from "./selfie-authors.sql";

/**
 * Selfies (up to limit) the signed-in viewer (from the cookie, `getViewerId`) loved and may still see.
 * @param int start = 0 The index of the first selfie. LIMIT start, limit
 * @param int limit = 10 The max number of selfies. LIMIT start, limit
 *
 * @return array The result
 */
export const dbGetLovedSelfies = async (
  { skip: start = 0, limit = 10 }: IGetSelfiesOptions,
): Promise<ISelfie[]> => {
  "use server";

  const selfId = await getViewerId();
  if (!selfId) {
    return [];
  }

  const [connection, release] = await getDbConnection();
  const [results, _fields] = await connection.query(
    `
        SELECT
          s.*,
          IF(l.user_id = :selfId, 1, 0) AS love,
          'selfie' AS 'type',
          1 as loves
        FROM selfies_with_user s
        LEFT JOIN love l ON s.id = l.selfie_id
        LEFT JOIN love_count lc ON lc.selfie_id = s.id
        WHERE (l.user_id = :selfId)
          AND ${canSeeSql("s", "selfId")}
        GROUP BY s.id, l.love_on, s.user_id, s.active_hash, s.hash, s.title, s.short_desc, s.selfie_date,
                  s.selfie_place, s.lat, s.lng, s.selfietype_id, s.added_on, s.edited_on,
                  s.lc_color, s.lc_brightness, s.me_color, s.me_brightness, s.username, s.name, s.possessive,
                  'type', love, loves
        ORDER BY l.love_on DESC
        LIMIT :start, :limit
      `,
    {
      selfId,
      start,
      limit,
    },
  );

  await attachCoauthors(connection, results as ISelfie[]);
  release();

  return results as ISelfie[];
};
