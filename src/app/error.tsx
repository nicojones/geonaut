"use client"; // Error components must be Client Components

import { useRouter } from "next/navigation";
import { startTransition, useEffect } from "react";

import { EmptyState } from "@/components/generic";

interface ErrorPageProps {
  error: Error & { digest?: string; };
  reset: () => void;
}

/** What every page shows when it fails to render, e.g. because the database can't be reached. */
export default function ErrorPage ({ error, reset }: ErrorPageProps): JSX.Element {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  const handleRetry = (): void => {
    // `reset` alone renders the failed server response again; `refresh` asks the server for a new one.
    startTransition(() => {
      router.refresh();
      reset();
    });
  };

  return (
    <div className="selfie-list pt-[calc(var(--header-height)+4rem)]">
      <EmptyState
        title="something went wrong"
        body="this page didn't load. it's not you, it's the site."
        action={{ label: "try again", onClick: handleRetry }}
      />
    </div>
  );
}
