import classNames from "classnames";
import Image from "next/image";

import { NO_IMAGE } from "@/config";
import { selfieBackgroundStyle, selfieBoxShadowStyle, selfieLcImage, selfieMyImage } from "@/functions";
import { IClassName, ISelfie } from "@/types";

import { EditSelfieButton } from "./edit";
import { LoveSelfie } from "./love/LoveSelfie";
import { SelfieHeader } from "./SelfieHeader";

interface SelfieCardProps extends IClassName {
  selfie: ISelfie;
  /**
   * Load images with priority
   * @default false
   */
  priority?: boolean;
  /**
   * @default false
   */
  disabled?: boolean;

}

export const SelfieCard = ({ className = "", disabled = false, priority = false, selfie }: SelfieCardProps): JSX.Element => {
  return (
    <div
      className={classNames("flex flex-col max-w-full", className, { "pointer-events-none select-none": disabled })}
      style={{
        background: selfieBackgroundStyle(selfie.me_color, selfie.lc_color),
        boxShadow: selfieBoxShadowStyle(selfie.me_color),
      }}
    >
      <SelfieHeader selfie={selfie} />

      <div role="content" className="flex flex-col md:flex-row relative">
        {
          !disabled &&
          <>
            <LoveSelfie selfie={selfie} />
            <EditSelfieButton selfie={selfie} />
          </>
        }
        <Image
          src={disabled ? NO_IMAGE : selfieMyImage(selfie)}
          alt="My image"
          // On phones the selfie sits inside the landscape, bottom left; side by side from md up.
          className={classNames(
            "absolute left-3 bottom-3 z-[1] w-[35%] rounded-lg border-2 border-white shadow-lg",
            "md:static md:w-1/2 md:rounded-none md:border-0 md:shadow-none",
          )}
          width={1000}
          height={750}
          sizes="(max-width: 767px) 35vw, 50vw"
          priority={priority}
        />
        <Image
          src={disabled ? NO_IMAGE : selfieLcImage(selfie)}
          alt="Landscape image"
          className="w-full md:w-1/2"
          width={1000}
          height={750}
          sizes="(max-width: 767px) 100vw, 50vw"
          priority={priority}
        />
      </div>

    </div>
  );
};
