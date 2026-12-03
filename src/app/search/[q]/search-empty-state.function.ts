import { IEmptyStateAction } from "@/components/generic";
import { signInHref } from "@/functions";
import { ISearchResultType } from "@/types";

interface ISearchEmptyState {
  title: string;
  body?: string;
  action?: IEmptyStateAction;
}

const DATE_HINT = "dates match a month and year, like june 2024.";
const GUEST_HINT = "you're only searching public selfies.";

/**
 * What an empty search tab says. User search only matches an exact username, so it says so; the other tabs tell
 * a guest that private selfies aren't searched, and offer to sign in.
 */
export const searchEmptyState = (type: ISearchResultType, query: string, isAuthed: boolean): ISearchEmptyState => {
  if (type === "user") {
    return {
      title: `no user called @${query.replace(/^@/, "")}`,
      body: "user search only matches an exact username, like @nico.",
    };
  }

  const title = {
    selfie: `no selfies match “${query}”`,
    location: `no places match “${query}”`,
    date: `nothing from “${query}”`,
  }[type];
  const hints = [type === "date" ? DATE_HINT : null, isAuthed ? null : GUEST_HINT].filter(Boolean);

  return {
    title,
    body: hints.length ? hints.join(" ") : undefined,
    action: isAuthed
      ? undefined
      : { label: "sign in to search more", href: signInHref(`/search/${encodeURIComponent(query)}`) },
  };
};
