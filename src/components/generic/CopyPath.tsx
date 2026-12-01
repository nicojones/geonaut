"use client";

import { CopyToClipboard, ICopyToClipboardProps } from "./CopyToClipboard";

type ICopyPathProps = Pick<ICopyToClipboardProps, "className" | "onCopy" | "withIcon" | "icon">;

/**
 * Copies the current page URL. The button renders the same on the server and in the browser (so hydration matches);
 * the URL is read only on click, which also picks up any client-side URL change since the page loaded.
 */
export const CopyPath = (props: ICopyPathProps): JSX.Element => (
  <CopyToClipboard
    {...props}
    copyValue={() => window.location.href}
    showNotification="URL copied! Share it anywhere"
  />
);
