/**
 * Only same-site paths survive as a return address after sign-in: one leading slash, no scheme and no `//host`.
 */
export const safeNextPath = (next: unknown): string | null =>
  typeof next === "string" && /^\/(?![/\\])/.test(next) ? next : null;

const withNext = (path: string, next?: string): string => {
  const safe = safeNextPath(next);
  return safe ? `${path}?next=${encodeURIComponent(safe)}` : path;
};

/** The sign-in page, coming back to `next` afterwards. */
export const signInHref = (next?: string): string => withNext("/auth/sign-in", next);

/** The sign-up page, coming back to `next` afterwards. */
export const signUpHref = (next?: string): string => withNext("/auth/sign-up", next);
