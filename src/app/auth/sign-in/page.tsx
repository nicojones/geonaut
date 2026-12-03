
import { Metadata } from "next";

import { AuthCard } from "@/components";
import { safeNextPath, signUpHref } from "@/functions";

import { SignInForm } from "./SignInForm";

export const metadata: Metadata = {
  title: "sign in - geonaut",
  description: "sign in to geonaut",
};

interface SignInProps {
  searchParams: { next?: string; };
}

export default async function SignIn ({ searchParams }: SignInProps): Promise<JSX.Element> {
  const next = safeNextPath(searchParams.next) ?? undefined;
  return (
    <AuthCard
      title="sign in to geonaut"
      orElse={{
        text: ["don't have an account?", "sign up"],
        url: signUpHref(next),
      }}
    >
      <SignInForm next={next} />
    </AuthCard>
  );
}
