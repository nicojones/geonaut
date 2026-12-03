import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

import { IStorageKey } from "@/types";

const LEEWAY_SECONDS = 60;

const base64UrlToBuffer = (s: string): Buffer => Buffer.from(s.replace(/-/g, "+").replace(/_/g, "/"), "base64");

let warnedMissingSecret = false;

/**
 * The id of the signed-in user, for privacy checks in SQL. 0 = guest.
 *
 * Read on the server from the `token` cookie, never from an argument: the `src/db` functions are server actions,
 * so the browser can call them with any argument it likes.
 *
 * The token is the PHP API's HS256 JWT. With `JWT_SECRET` set (the PHP `__SECRET_JWT_KEY__`), the signature,
 * `exp` and `nbf` are checked and anything invalid counts as a guest. Without it the token is only decoded, so a
 * hand-made cookie could pose as any user: set `JWT_SECRET` in production.
 */
export const getViewerId = async (): Promise<number> => {
  const jwt = cookies().get("token" satisfies IStorageKey)?.value;
  if (!jwt) {
    return 0;
  }

  const parts = jwt.split(".");
  if (parts.length !== 3) {
    return 0;
  }
  const [header, payload, signature] = parts;

  let claims: { exp?: number; nbf?: number; data?: { id?: number | string; }; };
  try {
    claims = JSON.parse(base64UrlToBuffer(payload).toString("utf8"));
  } catch {
    return 0;
  }

  const secret = process.env.JWT_SECRET;
  if (secret) {
    let alg: string | undefined;
    try {
      alg = JSON.parse(base64UrlToBuffer(header).toString("utf8"))?.alg;
    } catch {
      return 0;
    }
    if (alg !== "HS256") {
      return 0;
    }
    const expected = createHmac("sha256", secret).update(`${header}.${payload}`).digest();
    const given = base64UrlToBuffer(signature);
    if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
      return 0;
    }
    const now = Math.floor(Date.now() / 1000);
    if (typeof claims.exp === "number" && now > claims.exp + LEEWAY_SECONDS) {
      return 0;
    }
    if (typeof claims.nbf === "number" && now + LEEWAY_SECONDS < claims.nbf) {
      return 0;
    }
  } else if (!warnedMissingSecret) {
    warnedMissingSecret = true;
    console.warn("JWT_SECRET is not set: the viewer id for private selfies comes from an unverified token");
  }

  const id = Number(claims.data?.id ?? 0);
  return Number.isInteger(id) && id > 0 ? id : 0;
};
