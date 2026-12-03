import { CircularProgress } from "@mui/joy";
import classNames from "classnames";
import { RefObject } from "react";

import { ComponentChildren } from "@/types";

interface TagAnswerButtonProps {
  children: ComponentChildren;
  onClick: () => void;
  /**
   * Filled with the card's ink; otherwise outlined in it
   * @default false
   */
  solid?: boolean;
  /**
   * @default false
   */
  loading?: boolean;
  /**
   * @default false
   */
  disabled?: boolean;
  buttonRef?: RefObject<HTMLButtonElement>;
}

/**
 * A button drawn in the postcard's own colours: `--ink-lc` (text colour over the landscape end of the gradient)
 * and `--card-lc` (that end's colour). Must sit inside an element that sets both.
 */
export const TagAnswerButton = ({
  buttonRef, children, disabled = false, loading = false, onClick, solid = false,
}: TagAnswerButtonProps): JSX.Element => (
  <button
    ref={buttonRef}
    type="button"
    onClick={onClick}
    disabled={disabled || loading}
    aria-busy={loading || undefined}
    className={classNames(
      "relative h-10 px-4 rounded-md text-sm font-bold whitespace-nowrap border",
      "border-[color:var(--ink-lc)] transition-[background-color,opacity] duration-150",
      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink-lc)]",
      solid
        ? "bg-[color:var(--ink-lc)] text-[color:var(--card-lc)] hover:opacity-90"
        : "text-[color:var(--ink-lc)] hover:bg-[color-mix(in_srgb,var(--ink-lc)_14%,transparent)]",
      { "opacity-50": disabled && !loading },
    )}
  >
    <span className={classNames({ invisible: loading })}>{children}</span>
    {
      loading &&
      <span className="absolute inset-0 grid place-items-center">
        <CircularProgress
          sx={{
            "--CircularProgress-size": "18px",
            "--CircularProgress-trackThickness": "2px",
            "--CircularProgress-progressThickness": "2px",
            "--CircularProgress-progressColor": "currentColor",
            "--CircularProgress-trackColor": "transparent",
          }}
        />
      </span>
    }
  </button>
);
