import { Metadata } from "next";

import { ContactLink, LegalLink, LegalList, LegalPage, LegalSection, LegalText } from "@/components";

export const metadata: Metadata = {
  title: "terms - geonaut",
  description: "the rules for using geonaut",
};

export default async function TermsPage (): Promise<JSX.Element> {
  return (
    <LegalPage title="terms" updated="2 december 2026">
      <LegalText>
        by creating an account or using geonaut, on the web or in the iOS app, you agree to these terms
        and to the <LegalLink href="/privacy">privacy policy</LegalLink>.
      </LegalText>

      <LegalSection title="who can use geonaut">
        <LegalText>
          you must be at least 16 years old. one account per person, and keep your password to yourself.
        </LegalText>
      </LegalSection>

      <LegalSection title="your photos">
        <LegalText>
          you own the photos and words you post. by posting them, you give geonaut a free, worldwide licence to store,
          show and resize them on the site and in the app, for as long as they are up. only post photos you took
          or have the right to share.
        </LegalText>
      </LegalSection>

      <LegalSection title="zero tolerance for objectionable content">
        <LegalText>
          there is no tolerance for objectionable content or abusive users. don&apos;t post or comment:
        </LegalText>
        <LegalList
          items={[
            "nudity, sexual content, or anything involving minors",
            "violence, threats, or content that glorifies harm",
            "hate, harassment or bullying of anyone",
            "spam, scams, or someone else's photos or personal details",
            "anything illegal",
          ]}
        />
      </LegalSection>

      <LegalSection title="reporting and blocking">
        <LegalText>
          if you see a post that breaks these rules, report it from the post&apos;s menu in the geonaut app,
          or write to <ContactLink />. you can also block a user there, so you no longer see their posts.
        </LegalText>
        <LegalText>
          we review every report within 24 hours. content that breaks these rules is removed, and users who post it
          are removed from geonaut.
        </LegalText>
      </LegalSection>

      <LegalSection title="our side">
        <LegalText>
          geonaut can remove any content or account that breaks these terms, or for any other reason, at any time.
          geonaut is a small project offered as it is, without guarantees; we do our best to keep it running and your
          photos safe, but can&apos;t promise it will always be available.
        </LegalText>
      </LegalSection>

      <LegalSection title="leaving">
        <LegalText>
          you can delete your account at any time in <LegalLink href="/dashboard/settings">settings</LegalLink> or
          in the iOS app. this removes your posts and photos.
        </LegalText>
      </LegalSection>

      <LegalSection title="changes">
        <LegalText>
          if these terms change, we&apos;ll update this page. questions go to <ContactLink />.
        </LegalText>
      </LegalSection>
    </LegalPage>
  );
}
