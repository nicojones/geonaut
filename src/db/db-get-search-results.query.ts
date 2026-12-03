"use server";
import { getViewerId } from "@/functions/server/get-viewer-id.function";
import { ISearchResultType } from "@/types";

import { getDbConnection } from "./db.config";
import { canSeeSql } from "./selfie-authors.sql";

export interface ISearchResult {
  type: ISearchResultType;
  username?: string;
  hash?: string;
  active_hash?: string;
  added_on: string;
}

/**
 * Search hits of one type. Selfie, location and date hits only include selfies the viewer (from the cookie) may see.
 * User hits match the exact username (case-insensitive, an optional leading "@" ignored), never the name, and come
 * back even when the viewer can't see any of that user's selfies: that's how people find an all-private account.
 */
export const dbGetSearchResults = async (
  type: ISearchResultType,
  searchQuery: string,
  start: number,
  limit: number,
): Promise<ISearchResult[]> => {
  "use server";

  const viewerId = await getViewerId();
  const searchQueryLower = searchQuery.toLowerCase();
  let query = "";
  let params: Record<string, any> = {};

  switch (type) {
    case "selfie":
      query = `
        SELECT DISTINCT sout.id as ID, 'selfie' as type, '' as username, sout.hash, sout.active_hash, sout.added_on FROM (
          SELECT s.id, s.active_hash, s.hash, s.added_on FROM selfies_with_user s WHERE (s.hash = :q OR s.active_hash = :q)
          UNION
          SELECT s.id, s.active_hash, s.hash, s.added_on FROM selfies_with_user s WHERE LOWER(s.title) LIKE :qAprox OR SOUNDEX(s.title) = SOUNDEX(:q)
          UNION
          SELECT s.id, s.active_hash, s.hash, s.added_on FROM selfies_with_user s WHERE LOWER(s.short_desc) LIKE :qAprox OR SOUNDEX(s.short_desc) = SOUNDEX(:q)
          UNION
          (
            SELECT s.id, s.active_hash, s.hash, s.added_on
            FROM selfies_with_user s
            INNER JOIN selfies ON s.id = selfies.id
            WHERE LOWER(selfies.long_desc) LIKE :qAprox
          )
          ORDER BY added_on DESC
        ) sout
        INNER JOIN selfies cs ON cs.id = sout.id
        WHERE ${canSeeSql("cs", "viewerId")}
        ORDER BY sout.added_on DESC
        LIMIT :start, :limit
      `;
      params = {
        qAprox: `%${searchQueryLower}%`,
        q: searchQueryLower,
        viewerId,
        start,
        limit,
      };
      break;

    case "user":
      query = `
        SELECT 'user' as type, u.username, '' as hash, '' as active_hash, '' as added_on
        FROM users u
        WHERE LOWER(u.username) = LOWER(:username)
        LIMIT :start, :limit
      `;
      params = {
        username: searchQuery.trim().replace(/^@/, ""),
        start,
        limit,
      };
      break;

    case "location":
      query = `
        SELECT 'location' as type, '' as username, s.hash, s.active_hash, s.added_on
        FROM selfies_with_user s
        WHERE s.selfie_place LIKE :qAprox
          AND ${canSeeSql("s", "viewerId")}
        LIMIT :start, :limit
      `;
      params = {
        qAprox: `%${searchQueryLower}%`,
        viewerId,
        start,
        limit,
      };
      break;

    case "date": {
      const date = new Date(searchQuery);
      if (isNaN(date.getTime())) {
        return [];
      }

      const month = date.getMonth() + 1;
      const year = date.getFullYear();

      query = `
        SELECT 'date' as type, '' as username, s.hash, s.active_hash, s.added_on
        FROM selfies_with_user s
        WHERE MONTH(s.selfie_date) = :month AND YEAR(s.selfie_date) = :year
          AND ${canSeeSql("s", "viewerId")}
        LIMIT :start, :limit
      `;
      params = {
        month,
        year,
        viewerId,
        start,
        limit,
      };
      break;
    }
    default: {
      const _exhaustiveSearch: never = type;
      return [];
    }
  }

  const [connection, release] = await getDbConnection();
  const [results] = await connection.query(query, params);
  release();

  return results as ISearchResult[];
};
