"use server";
import { dbQuery } from "./db.config";

/** The user's id, or null when nobody has this username. A database error throws, so it never looks like "no user". */
export const dbGetUserIdFromUsername = async (username: string): Promise<number | null> => {
  "use server";

  const userInfo = await dbQuery(
    "SELECT u.id FROM users u WHERE LOWER(u.username) = :username LIMIT 1",
    { username },
  );

  return (userInfo as Array<{ id: number; }>)[0]?.id ?? null;
};
