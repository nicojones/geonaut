"use client";

import { Button, Typography } from "@mui/joy";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { useJwtTokenContext } from "@/context";
import { purgeCache } from "@/functions/server/purge-cache.function";
import { raiseOnError } from "@/functions/utils";

/**
 * Lets people delete their account (App Store guideline 5.1.1(v)). The API removes the account
 * together with its posts, photos, comments, loves and follows.
 */
export const SettingsDeleteAccount = (): JSX.Element => {
  const { api } = useJwtTokenContext();
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);

  const handleDelete = (): void => {
    if (prompt('type "delete" to permanently delete your account, your posts and your photos')?.toLowerCase() !== "delete") {
      return;
    }
    setLoading(true);

    const promise = api<Record<string, never>, never>({
      method: "POST",
      url: "/api/account/delete",
    })
      .then(raiseOnError)
      .then(() => purgeCache(["__settings__", "comments"]));

    toast.promise(promise, {
      success: () => {
        router.push("/auth/logout?status=deleted");
        return "your account was deleted";
      },
      error: (e) => {
        console.error(e);
        setLoading(false);
        return e?.message ?? e?.responseData?.message ?? "your account could not be deleted, please try again";
      },
    });
  };

  return (
    <section className="flex flex-col space-y-2">
      <Typography level="h4">delete account</Typography>
      <Typography level="body-sm">
        this permanently deletes your account, all your posts and their photos, your comments, loves and follows.
        it can&apos;t be undone.
      </Typography>
      <Button
        color="danger"
        variant="outlined"
        className="self-start"
        loading={loading}
        onClick={handleDelete}
      >
        delete account
      </Button>
    </section>
  );
};
