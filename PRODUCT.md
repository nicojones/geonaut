# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Any traveler who wants a long-running log of themselves and the places they pass through. The primary user is someone who keeps posting over months and years, from a phone or a laptop, often on the road. Nico's own log is the example and the first thing a newcomer sees, but strangers are the target, not only Nico's circle.

Secondary viewers are people who follow a traveler to see their private entries, and guests who arrive on a shared link or the homepage.

## Product Purpose

geonaut is a travel log of *you*, geocoded: each entry is a selfie and a photo of what you see or where you are, pinned to where and when it was taken. Over time it becomes a personal map and timeline of someone's travels.

Success is people keeping their log going over years, and the people who follow them coming back to see where they are now.

## Positioning

A geocoded travel log of a person, not of a destination: the entry is always *you* plus *what you see*. It is a small personal project by nico (Nico Kupfer), not a company. He has kept his own weekly log since 5 December 2014.

## Operating Context

- **Two clients, one API.**
  - The website (travel.kupfer.es; Next.js, repo nicojones/geonaut) reads MySQL directly for most pages and calls the PHP API for writes.
  - The iOS app (repo nicojones/geonaut-ios, SwiftUI) reads the PHP API (travel-api.kupfer.es, repo nicojones/geonaut-api). It shows the site's sign-in, sign-up, upload and edit pages, and someone's profile, in web sheets.
- **Posting** happens on the site's upload page (also inside the app's sheet): two photos, title, description, place and date.
- **Privacy** (since 2026-12-03): every selfie is public or private.
  - A private selfie is seen by its creator, its approved co-authors, and followers of either.
  - "my selfies are public" in settings only sets the default for new selfies.
- **Following** is how private entries become visible. Every new account follows nico (user 1) at sign-up so its feed isn't empty; it can unfollow any time.
- **Co-authors:** a selfie can tag other people who were there ("were you there?"), and they approve or decline.
- **First run:** guests see a note from nico on their first visit to `/` (site) or first launch (app), then the normal feed.

## Capabilities and Constraints

- **Feeds:** all selfies (public only), users (each person's latest public selfie), discover (people you follow), loved; plus search by selfie, place, date (month and year) and exact username.
- **Profiles:** a user's selfies and their map. The site has a follow button; the app opens the site profile to follow.
- **Dashboard:** your own selfies on a map, with co-author requests.
- **Privacy rules live in two places** (PHP `SelfieAuthorModel::canSeeSql` and the site's `src/db/selfie-authors.sql.ts`) and must change together.
- **Never confirm that a private selfie exists:** a hidden selfie looks exactly like a missing one.
- **User search only matches an exact username.**
- **Terminology:** "selfie" is one entry (the "me" photo plus the "lc" landscape photo). "Co-author" is a tagged person who was there. In code, `home` means all selfies and `discover` means people you follow.

## Brand Commitments

- **Name:** `geonaut`, always lowercase.
- **All product copy is lowercase.** The only capitals come from user data (names, titles, captions, comments). On iOS, `LowercaseCopyTests` enforces it.
- **Voice:** nico's own, first person where he speaks ("hi, i'm nico."), short, reassuring rather than selling.
- **No marketing emails, ever.** None have been sent since 2014.
- **Assets:** the planet logo (site `src/assets/logo.png`; app asset `Logo`) and nico's photo (user 1's avatar; bundled in the app as `NicoAvatar`).
- **Contact:** travel@kupfer.es.

## Evidence on Hand

- Nico's own log, about 500 selfies since December 2014, mostly private since 2026-12-03 (he plans to make 20–30 public).
- His first-run note, written by him (2026-12-04).
- No testimonials, user counts, press or reviews exist; future work must not invent them.

## Product Principles

1. **The person and the place are one entry.** Never show one photo without the other's context; the pair is the product.
2. **Private by default; access is earned by following.** A viewer's next step is to sign in or follow, never to be told what they're missing.
3. **A personal project, not a company.** No growth tricks, no marketing, no dark patterns; say plainly what happens (for example, the auto-follow).
4. **Quiet and lowercase.** The photos carry the colour and the emotion; product copy stays short and calm.
5. **One clear next step.** Each empty or blocked state offers at most one action, and none where none helps.
