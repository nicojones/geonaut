import "server-only";

import mysql from "mysql2/promise";
// @ts-expect-error invalid Typescript
import named from "named-placeholders";

const globalForDb = global as unknown as { dbPool: mysql.Pool; };

globalForDb.dbPool = globalForDb.dbPool || mysql.createPool({
  host: process.env.DB_HOST ?? "",
  user: process.env.DB_USER ?? "",
  database: process.env.DB_NAME ?? "",
  password: process.env.DB_PASS ?? "",
  ...(process.env.DB_PORT ? { port: +process.env.DB_PORT } : {}),
  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 10, // max idle connections, the default value is the same as `connectionLimit`
  idleTimeout: 60000, // idle connections timeout, in milliseconds, the default value 60000
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  namedPlaceholders: true,
});

const dbPool = globalForDb.dbPool;

/**
 * Runs one query and returns its rows. The connection goes back to the pool exactly once, also when the query fails.
 *
 * Don't hand out connections from here: one released twice stays in the pool after MySQL closes it, and every later
 * query that picks it up fails.
 *
 * Not `dbPool.query()`: in mysql2 3.10 a parameter it can't format throws outside the promise, and the caller waits
 * forever.
 */
export const dbQuery = async (sql: string, params: Record<string, unknown> | unknown[]): Promise<unknown[]> => {
  const connection = await dbPool.getConnection();
  try {
    const [rows] = await connection.query(sql, params);
    return rows as unknown[];
  } finally {
    connection.release();
  }
};

export const namedPlaceholders: ((q: string, p: Record<string, any>) => { sql: string; values: any[]; }) = named();
