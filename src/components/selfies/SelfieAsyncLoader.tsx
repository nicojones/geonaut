"use client";

import { ReactNode, useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { SCROLL_PADDING } from "@/config";
import { ComponentChildren, ISelfie, ISelfieFetcher, ISelfiesAsyncLoad } from "@/types";

import { SelfieCard } from "./SelfieCard";
import { ThatsAllFolks } from "./ThatsAllFolks";

interface SelfiesAsyncLoaderProps {
  fetcher?: ISelfieFetcher;
  children?: ComponentChildren;
  skip: number;
  /**
   * The list has nothing in it at all: show no end marker.
   * @default false
   */
  empty?: boolean;
  /**
   * Shown at the end instead of the "that's all folks" image.
   */
  end?: ReactNode;
}

export const SelfiesAsyncLoader = (
  { children, skip: initialSkip, fetcher, empty = false, end }: SelfiesAsyncLoaderProps,
): JSX.Element => {
  const [data, setData] = useState<ISelfiesAsyncLoad>({
    selfies: [],
    skip: initialSkip,
    loading: false,
    more: !!fetcher,
  });

  const handleScroll = useCallback((): void => {
    if (data.loading || !data.more || !fetcher) {
      return;
    }
    const doc = window.document.documentElement;
    const documentHeightToLoad = doc.scrollHeight - doc.clientHeight - SCROLL_PADDING;
    if (window.scrollY > documentHeightToLoad) {
      console.log("GETTING MORE ELEMENTS", data.skip);
      setData(d => ({ ...d, loading: true }));
      fetcher(data.skip)
        .then(r => setData(d => ({
          ...d,
          more: !!r.more,
          skip: data.skip + r.selfies.length,
          selfies: [...d.selfies, ...r.selfies],
          loading: false,
        })))
        .catch(e => {
          setData(d => ({ ...d, loading: false }));
          toast.error(String(e));
        });
    }
  }, [data.loading, data.skip, data.more, fetcher]);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const delayHandleScroll = (): void => {
      clearTimeout(timeout);
      timeout = setTimeout(handleScroll, 300);
    };

    // Add event listener on component mount
    window.addEventListener("scroll", delayHandleScroll);

    // Remove event listener on component unmount
    return () => {
      window.removeEventListener("scroll", delayHandleScroll);
      clearTimeout(timeout);
    };
  }, [handleScroll]);

  return (
    <main className="flex flex-col space-y-48" onScroll={handleScroll}>
      {children}

      {
        data.selfies.map((s: ISelfie) =>
          <SelfieCard key={s.id} selfie={s} />,
        )
      }
      {
        empty
          ? null
          : end && !data.more
            ? end
            : <ThatsAllFolks hidden={data.more} />
      }
    </main>
  );
};
