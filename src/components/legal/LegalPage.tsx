import { Typography } from "@mui/joy";
import Link from "next/link";

import { DashboardSheet } from "@/components/generic";
import { StickyHeader } from "@/components/header";
import { CONTACT_EMAIL } from "@/config";
import { ComponentChildren } from "@/types";

interface LegalPageProps {
  title: string;
  updated: string;
  children: ComponentChildren;
}

/**
 * Shared shell for /privacy and /terms. These pages are also opened in a sheet by the iOS app,
 * where the site header and footer are hidden, so everything they need is on the page itself.
 */
export const LegalPage = ({ children, title, updated }: LegalPageProps): JSX.Element =>
  <DashboardSheet>
    <StickyHeader header={title} sticky={false} small />
    <div className="flex flex-col space-y-8 max-w-2xl mx-auto w-full pb-16 !mt-0">
      <Typography level="body-sm">last updated {updated}</Typography>
      {children}
    </div>
  </DashboardSheet>;

interface LegalSectionProps {
  title: string;
  children: ComponentChildren;
}

export const LegalSection = ({ children, title }: LegalSectionProps): JSX.Element =>
  <section className="flex flex-col space-y-2">
    <Typography level="h4">{title}</Typography>
    {children}
  </section>;

export const LegalText = ({ children }: { children: ComponentChildren; }): JSX.Element =>
  <Typography level="body-md">{children}</Typography>;

export const LegalList = ({ items }: { items: ComponentChildren[]; }): JSX.Element =>
  <ul className="list-disc pl-6 space-y-1">
    {items.map((item, i) => <li key={i}><Typography level="body-md">{item}</Typography></li>)}
  </ul>;

export const ContactLink = (): JSX.Element =>
  <a href={`mailto:${CONTACT_EMAIL}`} className="is-link">{CONTACT_EMAIL}</a>;

export const LegalLink = ({ href, children }: { href: string; children: ComponentChildren; }): JSX.Element =>
  <Link href={href} className="is-link">{children}</Link>;
