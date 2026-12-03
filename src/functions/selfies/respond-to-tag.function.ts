import { raiseOnError } from "@/functions/utils";
import { IJwtContext, IResponseData, ISelfieAuthorStatus } from "@/types";

export type ITagDecision = "approve" | "decline";

/**
 * The tagged user approves or declines being a co-author of a selfie. PHP checks they have a pending tag.
 * The post's cache is purged through `/cache/purge` rather than the `purgeCache` server action, so the open page
 * keeps its state (the answered card folds in place instead of the route re-rendering).
 */
export const respondToTag = async (
  api: IJwtContext["api"],
  hash: string,
  decision: ITagDecision,
): Promise<IResponseData<{ status: ISelfieAuthorStatus; }>> =>
  await api<{ status: ISelfieAuthorStatus; }, any>({
    url: "/api/selfie/authors/respond",
    body: { hash, decision },
  })
    .then(raiseOnError)
    .then(r => {
      void fetch("/cache/purge", { method: "POST", body: JSON.stringify({ tags: [hash] }) }).catch(() => null);
      return r;
    });
