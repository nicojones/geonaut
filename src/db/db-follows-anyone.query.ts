"use server";
import { getViewerId } from "@/functions/server/get-viewer-id.function";

import { getDbConnection } from "./db.config";

/**
 * Whether the signed-in viewer (from the cookie, `getViewerId`) follows at least one user.
 * Decides if the home page shows people they follow or falls back to explore.
 */
export const dbFollowsAnyone = async (): Promise<boolean> => {
  "use server";

  const selfId = await getViewerId();
  if (!selfId) {
    return false;
  }

  const [connection, release] = await getDbConnection();
  const [rows] = await connection.query("SELECT 1 FROM follow WHERE follower = :selfId LIMIT 1", { selfId });
  release();

  return (rows as unknown[]).length > 0;
};
