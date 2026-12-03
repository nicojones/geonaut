"use client";

import { Button, Typography } from "@mui/joy";
import classNames from "classnames";
import Link from "next/link";

import { IClassName } from "@/types";

export interface IEmptyStateAction {
  label: string;
  href?: string;
  onClick?: () => void;
  /**
   * `button`: a solid button, for a state whose whole point is this action.
   * `link`: a quiet text link.
   * @default "button"
   */
  kind?: "button" | "link";
  /** @default "primary" */
  color?: "primary" | "success" | "neutral";
}

interface EmptyStateProps extends IClassName {
  title: string;
  body?: string;
  action?: IEmptyStateAction;
  /**
   * `card`: a ghost of a selfie card (the two photos, square, faint), the message on top. For feeds.
   * `plain`: the message only, centred. For a profile or a search tab.
   * @default "card"
   */
  variant?: "card" | "plain";
}

const EmptyStateAction = ({ action }: { action: IEmptyStateAction; }): JSX.Element => {
  if (action.kind === "link") {
    return action.href
      ? <Link href={action.href} className="is-link text-sm">{action.label}</Link>
      : <button type="button" onClick={action.onClick} className="is-link text-sm">{action.label}</button>;
  }
  const linkProps = action.href ? { component: Link, href: action.href } : {};
  return (
    <Button
      {...linkProps}
      onClick={action.onClick}
      color={action.color ?? "primary"}
      variant="solid"
    >
      {action.label}
    </Button>
  );
};

const Message = ({ action, body, title }: Omit<EmptyStateProps, "variant" | "className">): JSX.Element => (
  <div className="flex flex-col items-center text-center space-y-2 max-w-sm">
    <Typography level="title-lg" sx={{ textWrap: "balance" }}>{title}</Typography>
    {body && <Typography level="body-md" textColor="text.secondary" sx={{ textWrap: "pretty" }}>{body}</Typography>}
    {action && <div className="pt-3"><EmptyStateAction action={action} /></div>}
  </div>
);

/**
 * What a list shows when there's nothing in it the viewer may see. One message, at most one action.
 * No heading above it: the page's own header stays.
 */
export const EmptyState = ({ className, variant = "card", ...message }: EmptyStateProps): JSX.Element => {
  if (variant === "plain") {
    return (
      <div className={classNames("flex justify-center py-16 px-4", className)}>
        <Message {...message} />
      </div>
    );
  }

  return (
    <div className={classNames("relative w-full", className)}>
      {/* The shape of a selfie card: one photo on phones, the selfie and the landscape side by side from md. */}
      <div aria-hidden className="flex flex-row">
        <div className="hidden md:block w-1/2 aspect-[4/3] bg-black/[0.04] dark:bg-white/[0.04]" />
        <div className="w-full md:w-1/2 aspect-[4/3] min-h-80 md:min-h-0 bg-black/[0.04] dark:bg-white/[0.04] md:border-l md:border-black/[0.04] md:dark:border-white/[0.04]" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <Message {...message} />
      </div>
    </div>
  );
};

interface ListEndProps {
  text: string;
  action?: IEmptyStateAction;
}

/** A quiet last line under a list, in place of the "that's all folks" image. */
export const ListEnd = ({ action, text }: ListEndProps): JSX.Element => (
  <div className="flex flex-col items-center text-center space-y-2 py-16">
    <Typography level="body-md" textColor="text.secondary">{text}</Typography>
    {action && <EmptyStateAction action={{ ...action, kind: "link" }} />}
  </div>
);
