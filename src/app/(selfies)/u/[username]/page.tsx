import { Metadata } from "next";
import { redirect } from "next/navigation";

import { SelfiePage, UserEmptyState, UserPageHeader } from "@/components";
import { dbGetSelfies } from "@/db/db-get-selfies.query";
import { dbGetUserIdFromUsername } from "@/db/db-get-user-id-from-username.query";
import { dbGetUserInfo } from "@/db/db-get-user-info.query";
import { selfieResults, toQuery, userMetadata } from "@/functions";
import { ISelfiesData, IUrlParams, IUserData } from "@/types";

async function getUserIdOrRedirect (username: string): Promise<number> {
  return await dbGetUserIdFromUsername(username) ?? redirect("/user-not-found" + toQuery({ username }));
}

async function getUserInfo (userId: number): Promise<IUserData> {
  return await dbGetUserInfo(userId);
}

export async function generateMetadata (
  { params }: IUrlParams<"username">,
): Promise<Metadata> {
  const userId = await getUserIdOrRedirect(params.username);
  const userInfo = await getUserInfo(userId);
  return userMetadata(userInfo);
}

async function getUserSelfies (userId: number, skip: number): Promise<ISelfiesData> {
  "use server";
  return await dbGetSelfies({ userId, skip, limit: 10 })
    .then(r => selfieResults(r, 10));
}

export default async function UserPage ({ params }: IUrlParams<"username">): Promise<JSX.Element> {
  const userId = await getUserIdOrRedirect(params.username);
  const getUserSelfiesWithUserId = getUserSelfies.bind(null, userId);
  const userSelfies = await getUserSelfiesWithUserId(0);
  const userData = await getUserInfo(userId);

  return (
    <>
      <SelfiePage
        fetcher={userSelfies.more ? getUserSelfiesWithUserId : undefined}
        initialSelfies={userSelfies.selfies}
        header={<UserPageHeader user={userData} />}
        sticky={false}
        empty={<UserEmptyState user={userData} />}
      />
    </>
  );
}
