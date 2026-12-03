"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { EmptyState } from "@/components/generic";
import { useJwtTokenContext } from "@/context";
import { signInHref } from "@/functions";
import { IUserData } from "@/types";

interface UserEmptyStateProps {
  user: Pick<IUserData, "username" | "ifollow">;
}

/**
 * A profile with no selfies the viewer may see. What to say depends on who's looking: yourself, a follower,
 * someone signed in who doesn't follow yet, or a guest. Never says whether private selfies exist.
 */
export const UserEmptyState = ({ user }: UserEmptyStateProps): JSX.Element => {
  const { api, isAuthed, user: me } = useJwtTokenContext();
  const router = useRouter();
  const [following, setFollowing] = useState<boolean>(false);

  if (isAuthed && me?.username === user.username) {
    return (
      <EmptyState
        variant="plain"
        title="you haven't posted yet"
        body="your selfies show up here, and on your map."
        action={{ label: "upload a selfie", href: "/new" }}
      />
    );
  }

  if (isAuthed && user.ifollow === true) {
    return <EmptyState variant="plain" title={`@${user.username} hasn't posted yet`} />;
  }

  const body = "private selfies are only seen by followers.";

  if (!isAuthed) {
    return (
      <EmptyState
        variant="plain"
        title="nothing you can see yet"
        body={body}
        action={{ label: "sign in to follow", href: signInHref(`/u/${user.username}`) }}
      />
    );
  }

  const handleFollow = (): void => {
    if (following) {
      return;
    }
    setFollowing(true);
    api<any, any>({ url: "/api/follow", body: { username: user.username } })
      // The page re-renders with whatever is now visible, and the header's button follows along.
      .then(() => router.refresh())
      .catch(e => {
        setFollowing(false);
        toast.error(String(e));
      });
  };

  return (
    <EmptyState
      variant="plain"
      title="nothing you can see yet"
      body={body}
      action={{ label: following ? "following" : `follow @${user.username}`, onClick: handleFollow, color: "success" }}
    />
  );
};
