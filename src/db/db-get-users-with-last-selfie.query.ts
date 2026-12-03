"use server";
import { getViewerId } from "@/functions/server/get-viewer-id.function";
import { IGetSelfiesOptions, ISelfie } from "@/types";

import { getDbConnection } from "./db.config";

/**
 * Every user's latest public selfie (the /users page). Private selfies never show here, whoever is looking.
 */
export const dbGetUsersWithLastSelfie = async (
  { skip: start = 0, limit = 10 }: IGetSelfiesOptions,
): Promise<ISelfie[]> => {
  "use server";

  const selfId = await getViewerId();

  const [connection, release] = await getDbConnection();
  const [results, _fields] = await connection.query(
    `
        SELECT
            s.*,
            IF(l.user_id = :selfId, 1, 0) AS love,
            IF(:selfId = 0, 0,
            IF(:selfId = s.user_id, 'yes', 'no')) as is_owner,
            'user' AS 'type',
            COALESCE(lc.loves, 0) as loves,
            REPLACE(u.short_desc, '&#10;', '') AS profile
        FROM selfies_with_user s
        INNER JOIN public_selfies_added_on sao ON (s.added_on = sao.added_on AND s.user_id = sao.user_id)
        LEFT JOIN love l ON (s.id = l.selfie_id AND :selfId = l.user_id)
        LEFT JOIN love_count lc ON lc.selfie_id = s.id
        LEFT JOIN users u ON u.id = s.user_id
        WHERE s.is_public = 1
        GROUP BY s.id, s.user_id, s.active_hash, s.hash, s.title, s.short_desc, s.selfie_date,
                  s.selfie_place, s.lat, s.lng, s.selfietype_id, s.added_on, s.edited_on,
                  s.lc_color, s.me_color, s.me_brightness, s.lc_brightness, s.username, s.name, s.possessive,
                  is_owner, 'type', profile, love, loves
        ORDER BY s.added_on DESC
        LIMIT :start, :limit
      `,
    {
      selfId,
      start,
      limit,
    },
  );

  release();

  return results as ISelfie[];
};
