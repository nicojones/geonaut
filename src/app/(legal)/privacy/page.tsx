import { Metadata } from "next";

import { ContactLink, LegalLink, LegalList, LegalPage, LegalSection, LegalText } from "@/components";

export const metadata: Metadata = {
  title: "privacy - geonaut",
  description: "what geonaut collects, why, and how to delete your account",
};

export default async function PrivacyPage (): Promise<JSX.Element> {
  return (
    <LegalPage title="privacy" updated="8 december 2026">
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
            "in the iOS app, if you allow notifications: an apple push notification token, which identifies your device",
          ]}
        />
      </LegalSection>

      <LegalSection title="why">
        <LegalText>
          to run your account and show your posts. your email is used to sign you in, reset your password and,
          if you turn it on, send you a weekly digest. nobody else can see your email.
        </LegalText>
        <LegalText>
          the push notification token is kept with your account and used only to send notifications to your phone
          about loves, comments, tags and new posts. it&apos;s deleted when you sign out of the app.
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
            "apple delivers the iOS app's notifications, so it gets the notifications we send you",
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
          your comments and loves, who you follow, and any push notification tokens. it can&apos;t be undone.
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
