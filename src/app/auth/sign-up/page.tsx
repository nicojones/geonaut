import { Metadata } from "next";

import { AuthCard } from "@/components";
import { safeNextPath, signInHref } from "@/functions";

import { SignUpForm } from "./SignUpForm";

export const metadata: Metadata = {
  title: "sign up - geonaut",
  description: "create an account in geonaut",
};

interface SignUpProps {
  searchParams: { next?: string; };
}

export default async function SignUp ({ searchParams }: SignUpProps): Promise<JSX.Element> {
  const next = safeNextPath(searchParams.next) ?? undefined;
  return (
    <AuthCard
      title="create an account"
      orElse={{
        text: ["already have an account?", "sign in"],
        url: signInHref(next),
      }}
    >
      <SignUpForm next={next} />
    </AuthCard>
  );
}
