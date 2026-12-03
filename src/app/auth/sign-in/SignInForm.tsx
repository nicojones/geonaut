"use client";

import Cookies from "js-cookie";
import { useFormState } from "react-dom";

import { useJwtTokenContext } from "@/context";
import { ILoginFormFields, IStorageKey } from "@/types";

import { signInSubmit } from "./sign-in-submit.function";
import { SignInFormFields } from "./SignInFormFields";

const INITIAL_STATE: Partial<ILoginFormFields> = {};

interface SignInFormProps {
  /** Where to go after signing in, instead of the dashboard. */
  next?: string;
}

export const SignInForm = ({ next }: SignInFormProps): JSX.Element => {
  const { setJwt } = useJwtTokenContext();

  const handleFormSubmit = (_prevState: Partial<ILoginFormFields>, data: FormData): Promise<any> => {
    return signInSubmit(_prevState, data).then((r) => {
      const tokenCookie: string | undefined = Cookies.get("token" satisfies IStorageKey);
      if (tokenCookie) {
        setJwt(tokenCookie);
      }
      return r;
    });
  };

  const [errors, formAction] = useFormState<Partial<ILoginFormFields>, any>(handleFormSubmit, INITIAL_STATE);

  return (
    <>
      <form action={formAction}>
        {next && <input type="hidden" name="next" value={next} />}
        <SignInFormFields errors={errors} />
      </form>
    </>
  );
};
