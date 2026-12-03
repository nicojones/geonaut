import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

/**
 * Purges cache tags without touching the open page. The `purgeCache` server action does the same, but a server
 * action that revalidates also re-renders the route the visitor is on, remounting its client state; the pending
 * tags page needs its answered cards to stay on screen.
 */
export async function POST (request: NextRequest): Promise<NextResponse> {
  const body: unknown = await request.json().catch(() => null);
  const tags: unknown = (body as { tags?: unknown; } | null)?.tags;

  if (!Array.isArray(tags) || !tags.length || tags.length > 20 || !tags.every(t => typeof t === "string" && t.length <= 64)) {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  tags.forEach(t => revalidateTag(t));
  return NextResponse.json({ success: true });
}
