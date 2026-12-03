"use server";
import { decode } from "html-entities";

import { getViewerId } from "@/functions/server/get-viewer-id.function";
import { ISelfie } from "@/types";

import { getDbConnection } from "./db.config"; // Adjust the import path as necessary
import { attachCoauthors, authoredBySql, canSeeSql } from "./selfie-authors.sql";

/**
 * One selfie by its active hash, or null when it doesn't exist or the viewer (from the cookie) may not see it.
 */
export const dbGetSelfieByHash = async (
  hash: string,
  fetchLongDesc: boolean = false,
): Promise<ISelfie | null> => {
  "use server";

  const selfId = await getViewerId();

  const [connection, release] = await getDbConnection();
  let query = "";
  const params: Record<string, string | number> = { hash };

  if (selfId) {
    query = `
      SELECT
        s.*,
        IF(l.user_id = :selfId, 1, 0) AS love,
        IF(f.follower = :selfId, 1, 0) AS following,
        -- is_owner = can edit (creator or approved co-author); is_creator = can delete
        IF(${authoredBySql("s", "selfId")}, 'yes', 'no') AS is_owner,
        IF(s.user_id = :selfId, 1, 0) AS is_creator,
        'selfie' AS 'type',
        COALESCE(lc.loves, 0) AS loves
      FROM selfies_with_user s
      LEFT JOIN love l ON (s.id = l.selfie_id AND :selfId = l.user_id)
      LEFT JOIN follow f ON (s.user_id = f.followed AND f.follower = :selfId)
      LEFT JOIN love_count lc ON lc.selfie_id = s.id
      WHERE s.active_hash = :hash
        AND ${canSeeSql("s", "selfId")}
      LIMIT 1
    `;
    params.selfId = selfId;
  } else {
    query = `
      SELECT
        s.*,
        0 AS love, 0 AS following, 'no' AS is_owner, 0 AS is_creator,
        'selfie' AS 'type',
        COALESCE(lc.loves, 0) AS loves
      FROM selfies_with_user s
      LEFT JOIN users u ON s.user_id = u.id
      LEFT JOIN love_count lc ON lc.selfie_id = s.id
      WHERE s.active_hash = :hash
        AND s.is_public = 1
      LIMIT 1
    `;
  }

  const [results] = await connection.query(query, params);
  await attachCoauthors(connection, results as ISelfie[]);
  release();

  if ((results as any[]).length === 0) {
    return null;
  }

  const selfie: ISelfie = (results as any[])[0];

  if (fetchLongDesc) {
    selfie.long_desc = await getLongDesc(selfie.id) ?? "";
  }

  return selfie;
};

// Placeholder function - replace with your actual implementation
const getLongDesc = async (id: number): Promise<string | null> => {
  const [connection, release] = await getDbConnection();
  const [results] = await connection.query("SELECT long_desc FROM selfies WHERE id = ?", [id]);
  release();

  if ((results as any[]).length === 0) {
    return null;
  }

  return decode((results as any[])[0]?.long_desc ?? "") ?? "";
};
