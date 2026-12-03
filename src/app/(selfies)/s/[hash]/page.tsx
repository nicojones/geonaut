import { Metadata } from "next";

import { SingleSelfie } from "@/components/selfies/one";
import { SingleSelfieContextWrapper } from "@/context/SingleSelfieContextWrapper";
import { dbGetSelfieByHash } from "@/db/db-get-selfie-by-hash.query";
import { selfieMetadata } from "@/functions";
import { ISelfie, ISelfieData, IUrlParams } from "@/types";

import { SelfieNotHere } from "./SelfieNotHere";

export async function generateMetadata (
  { params }: IUrlParams<"hash">,
): Promise<Metadata> {
  const selfie = (await getSelfie(params.hash)).selfie;
  if (selfie) {
    return selfieMetadata(selfie);
  } else {
    return {};
  }
}

const getSelfie = async (hash: string): Promise<ISelfieData<ISelfie | null>> => {
  return await dbGetSelfieByHash(hash, true)
    .then(s => ({ title: s?.title ?? "not found", selfie: s }));
};

export default async function SingleSelfiePage ({ params }: IUrlParams<"hash">): Promise<JSX.Element> {
  const selfie = (await getSelfie(params.hash)).selfie;

  if (!selfie) {
    return <SelfieNotHere hash={params.hash} />;
  }

  return (
    <SingleSelfieContextWrapper initialData={selfie}>
      <SingleSelfie exists />
    </SingleSelfieContextWrapper>
  );
}
