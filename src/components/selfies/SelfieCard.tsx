import classNames from "classnames";
import Image from "next/image";

import { NO_IMAGE } from "@/config";
import {
  isUserCardWithoutSelfie, selfieBoxShadowStyle, selfieColors, selfieGradientVars, selfieLcImage, selfieMyImage,
} from "@/functions";
import { IClassName, ISelfie } from "@/types";

import { EditSelfieButton } from "./edit";
import { LoveSelfie } from "./love/LoveSelfie";
import { SelfieHeader } from "./SelfieHeader";
import { SelfieUserCard } from "./SelfieUserCard";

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
  if (isUserCardWithoutSelfie(selfie)) {
    return <SelfieUserCard selfie={selfie} className={className} />;
  }

  const colors = selfieColors(selfie);

  return (
    <div
      className={classNames(
        "flex flex-col max-w-full",
        // Me colour to landscape colour, in the direction the photos run: stacked on phones, side by side from md.
        "bg-[linear-gradient(to_bottom,var(--selfie-me),var(--selfie-lc))]",
        "md:bg-[linear-gradient(to_right,var(--selfie-me),var(--selfie-lc))]",
        className,
        { "pointer-events-none select-none": disabled },
      )}
      style={{
        ...selfieGradientVars(colors),
        boxShadow: colors ? selfieBoxShadowStyle(colors.me.rgb) : undefined,
      }}
    >
      <SelfieHeader selfie={selfie} />

      <div role="content" className="flex flex-col md:flex-row relative">
        <Image
          src={disabled ? NO_IMAGE : selfieMyImage(selfie)}
          alt="My image"
          // On phones the selfie sits inside the landscape, bottom left; side by side from md up.
          // No z-index: a flex item keeps it even when static, which would lift this photo over the buttons.
          className={classNames(
            "absolute left-3 bottom-3 w-[35%] border-2 border-white shadow-lg",
            "md:static md:w-1/2 md:border-0 md:shadow-none",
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
        {
          // After the photos, so the buttons paint over them (and over the phone inset) without a z-index.
          !disabled &&
          <>
            <LoveSelfie
              selfie={selfie}
              // Phones: bottom right of the landscape. md up: the default spot on the seam between the photos.
              className={classNames(
                "right-3 bottom-3",
                "md:right-auto md:bottom-auto md:left-[50%] md:top-1/2 md:translate-x-[-50%] md:translate-y-[-50%]",
                "lg:translate-y-0 lg:-top-3",
              )}
            />
            <EditSelfieButton selfie={selfie} />
          </>
        }
      </div>

    </div>
  );
};
