import { z } from "zod";

/**
 * Booleans from the PHP API arrive as true/false, 1/0 or "1"/"0". Anything else is false.
 */
export const apiBoolean = (v: unknown): boolean => v === true || v === 1 || v === "1" || v === "true";

export const ApiBooleanValidator = z.preprocess(apiBoolean, z.boolean());
