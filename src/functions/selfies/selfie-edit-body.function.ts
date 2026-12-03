import { ISelfieEdit } from "@/types";
import { apiBoolean } from "@/validators/api-boolean.validator";

/**
 * The POST body for publish / save-changes. `coauthors` goes as a comma-separated string (PHP explodes it);
 * it's left out when unknown, which PHP reads as "no change". `is_public` goes as a real boolean (the API may have
 * handed it over as 0/1), and is left out when unknown.
 */
export const selfieEditBody = ({ coauthors, is_public: isPublic, ...selfie }: ISelfieEdit): Record<string, any> => ({
  ...selfie,
  ...(coauthors ? { coauthors: coauthors.join(",") } : {}),
  ...(isPublic !== undefined ? { is_public: apiBoolean(isPublic) } : {}),
});
