"use client"; // Error components must be Client Components

import { useEffect } from "react";

export default function Error ({
  error,
}: {
  error: Error & { digest?: string; };
  reset: () => void;
}): JSX.Element {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    // <SingleSelfie exists={false}
    <>error !</>
  );
}
