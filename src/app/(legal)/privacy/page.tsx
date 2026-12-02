import { Metadata } from "next";

import { ContactLink, LegalLink, LegalList, LegalPage, LegalSection, LegalText } from "@/components";

export const metadata: Metadata = {
  title: "privacy - geonaut",
  description: "what geonaut collects, why, and how to delete your account",
};

export default async function PrivacyPage (): Promise<JSX.Element> {
  return (
    <LegalPage title="privacy" updated="2 december 2026">
      <LegalText>
        geonaut is a small travel blog where people post selfies from the places they visit.
        this page says what we keep about you and why. the short version: only what the site needs to work,
        no ads, no tracking.
      </LegalText>

      <LegalSection title="what we collect">
        <LegalList
          items={[
            "your name, username and email address",
            "your birthday, if you give it",
            "the photos you upload",
            "where each post was taken, and its title and caption",
            "your comments, loves and who you follow",
            "your settings, like the weekly email digest",
          ]}
        />
      </LegalSection>

      <LegalSection title="why">
        <LegalText>
          to run your account and show your posts. your email is used to sign you in, reset your password and,
          if you turn it on, send you a weekly digest. nobody else can see your email.
        </LegalText>
      </LegalSection>

      <LegalSection title="posts are public">
        <LegalText>
          everything you post is public: your photos, where they were taken, captions, comments and your profile.
          anyone can see them, signed in or not, and search engines may index them. don&apos;t post anything
          you want to keep private.
        </LegalText>
      </LegalSection>

      <LegalSection title="who else sees your data">
        <LegalList
          items={[
            "brevo sends our emails, so it gets your email address and the email we send you",
            "mapbox draws the maps and finds places when you search for a location",
          ]}
        />
        <LegalText>
          we don&apos;t sell your data, show ads, or use analytics or tracking cookies.
          the only cookies are the ones that keep you signed in and remember light or dark mode.
        </LegalText>
      </LegalSection>

      <LegalSection title="deleting your account">
        <LegalText>
          you can delete your account at any time in <LegalLink href="/dashboard/settings">settings</LegalLink>,
          or in the geonaut iOS app under settings. this removes your account, your posts and their photos,
          your comments and loves, and who you follow. it can&apos;t be undone.
        </LegalText>
      </LegalSection>

      <LegalSection title="questions">
        <LegalText>
          write to <ContactLink /> to ask what we hold about you, to fix it, or for anything else about your privacy.
          see also the <LegalLink href="/terms">terms</LegalLink>.
        </LegalText>
      </LegalSection>
    </LegalPage>
  );
}
