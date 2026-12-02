/**
 * When we are this far from the bottom of the screen, new Selfies are loaded
 */
export const SCROLL_PADDING = 150;

export const TZ_OFFSET = new Date().getTimezoneOffset() * 60_000;

/**
 * Allowed image types. The API only takes JPEG and PNG.
 * Don't list HEIC here: when `accept` names only JPEG/PNG, iOS converts camera
 * photos (HEIC) to JPEG before handing them to the page.
 */
export const ALLOWED_CUSTOM_DATA_FILE_FORMATS = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
} as const;

/**
 * Coordinates for Zürich. Used to center the map in the abscence of markers
 * Export as [LNG, LAT].
 */
export const ZURICH_COORDS: [number, number] = [8.55, 47.38];

export const DEFAULT_MAP_ZOOM = 4 as const;
export const MAX_MAP_ZOOM = 14 as const;
export const SET_PIN_MAP_ZOOM = 10 as const;

export const MS_PER_DAY = 86_400_000 as const;
export const MS_PER_WEEK = MS_PER_DAY * 7;
export const MS_PER_YEAR = MS_PER_WEEK * 52;
export const PIN_GRADIENT_COLOR_FROM = "#8e44ad" as const;
export const PIN_GRADIENT_COLOR_TO = "#27ae60" as const;

export const NO_IMAGE = (process.env.NEXT_PUBLIC_RESOURCES_URL as string) + "/images/pictures/ph.png";

/**
 * Where people can write to about their account, privacy or reported content.
 * The PHP API config (`Email / REPLY_TO`) still says travel@kupfer.com; that looks like a typo.
 */
export const CONTACT_EMAIL = "travel@kupfer.es" as const;
