"use client";

import { RefObject, useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { useJwtTokenContext } from "@/context";
import { ITagDecision, respondToTag } from "@/functions/selfies/respond-to-tag.function";

/**
 * Where an answer to a co-author tag stands.
 * `confirming-decline` sits between "not me" and the real decline, because declining is final:
 * the API refuses a second answer and the inviter can't tag you on that post again.
 */
export type ITagResponseState = "idle" | "confirming-decline" | "busy" | "approved" | "declined";

export interface ITagResponse {
  state: ITagResponseState;
  /**
   * The decision being sent while `state` is `busy`, so only that button shows it is working
   */
  pending: ITagDecision | null;
  approve: () => void;
  askDecline: () => void;
  cancelDecline: () => void;
  decline: () => void;
  /**
   * Put on "not me": focus returns here when the decline is called off
   */
  askRef: RefObject<HTMLButtonElement>;
  /**
   * Put on "keep it": focus lands on the safe choice when the decline question opens
   */
  keepRef: RefObject<HTMLButtonElement>;
}

/**
 * Shared by the /dashboard/tags card and the notifications drawer row.
 * Not exported from `@/functions`: that barrel is imported by server components.
 * @param hash the post's `active_hash`
 * @param onAnswered runs after the API accepted the answer (the drawer refreshes its list)
 */
export const useTagResponse = (hash: string, onAnswered?: (decision: ITagDecision) => void): ITagResponse => {
  const { api } = useJwtTokenContext();
  const [state, setState] = useState<ITagResponseState>("idle");
  const [pending, setPending] = useState<ITagDecision | null>(null);
  // Read by the actions, so each only moves from the state it belongs to: an answer is final, and a click on a
  // folded card's (inert) buttons can't reopen it
  const current = useRef<ITagResponseState>(state);
  current.current = state;

  const send = useCallback((decision: ITagDecision): void => {
    // On failure the buttons come back exactly as they were
    const before: ITagResponseState = decision === "approve" ? "idle" : "confirming-decline";
    if (current.current !== before) {
      return;
    }
    current.current = "busy";
    setPending(decision);
    setState("busy");
    respondToTag(api, hash, decision)
      .then(r => {
        setState(r.status === "approved" ? "approved" : "declined");
        onAnswered?.(decision);
      })
      .catch(err => {
        setState(before);
        toast.error(String(err?.message ?? err));
      })
      .finally(() => setPending(null));
  }, [api, hash, onAnswered]);

  const askRef = useRef<HTMLButtonElement>(null);
  const keepRef = useRef<HTMLButtonElement>(null);
  const previous = useRef<ITagResponseState>(state);
  useEffect(() => {
    // Only on the user's own moves between the two questions, never on mount
    if (state === "confirming-decline" && previous.current === "idle") {
      keepRef.current?.focus();
    } else if (state === "idle" && previous.current === "confirming-decline") {
      askRef.current?.focus();
    }
    previous.current = state;
  }, [state]);

  return {
    state,
    pending,
    askRef,
    keepRef,
    approve: useCallback(() => send("approve"), [send]),
    askDecline: useCallback(() => setState(s => s === "idle" ? "confirming-decline" : s), []),
    cancelDecline: useCallback(() => setState(s => s === "confirming-decline" ? "idle" : s), []),
    decline: useCallback(() => send("decline"), [send]),
  };
};
