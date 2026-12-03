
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
   * One plain line shown when there are no selfies (e.g. everything is private). Placeholder until the
   * empty states get designed.
   */
  empty?: string;
}

export const SelfiePage = ({ header, initialSelfies, fetcher, sticky = true, empty }: SelfiePageProps): JSX.Element => {
  return (
    <div className="selfie-list">
      <SelfiesAsyncLoader fetcher={fetcher} skip={initialSelfies.length}>
        <StickyHeader sticky={sticky} header={header} />
        {
          !initialSelfies.length && !!empty &&
          <p className="text-center">({empty})</p>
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
