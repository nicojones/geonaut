import { ReactNode } from "react";

import { StickyHeader } from "@/components/header";
import { ISelfie, ISelfieFetcher } from "@/types";

import { SelfiesAsyncLoader } from "./SelfieAsyncLoader";
import { SelfieCard } from "./SelfieCard";

interface SelfiePageProps {
  initialSelfies: ISelfie[];
  header: JSX.Element | string | undefined;
  fetcher?: ISelfieFetcher;
  /**
   * @default true
   */
  sticky?: boolean;
  /**
   * Shown instead of the list when there are no selfies the viewer may see, usually an `EmptyState`.
   * The header shrinks so the message sits in the first screen.
   */
  empty?: ReactNode;
  /**
   * Shown at the very end of a list, instead of the "that's all folks" image.
   */
  end?: ReactNode;
}

export const SelfiePage = (
  { header, initialSelfies, fetcher, sticky = true, empty, end }: SelfiePageProps,
): JSX.Element => {
  const isEmpty = !initialSelfies.length && !fetcher;

  return (
    <div className="selfie-list">
      <SelfiesAsyncLoader fetcher={fetcher} skip={initialSelfies.length} empty={isEmpty} end={end}>
        {
          isEmpty && !!empty
            ? (
              <div className="flex flex-col pt-[var(--header-height)]">
                <StickyHeader sticky={false} small header={header} />
                {empty}
              </div>
            )
            : <StickyHeader sticky={sticky} header={header} />
        }
        {
          initialSelfies.map((s: ISelfie, index: number) =>
            <SelfieCard key={s.id} selfie={s} priority={index < 3} />,
          )
        }
      </SelfiesAsyncLoader>
    </div>
  );
};
