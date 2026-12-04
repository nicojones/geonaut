---
name: geonaut
description: a travel log of you, and what you see, pinned to where it was taken
colors:
  brand-terracotta: "#B4532A"
  terracotta-light: "#E59A79"
  follow-green: "#1F7A1F"
  paper: "#FAFAFA"
  slate-night: "#323232"
  ink: "#000000"
  snow: "#FFFFFF"
  caption-light: "#EEEEEE"
  caption-dark: "#333333"
  emboss-gray: "#BBBBBB"
  ghost-pane-light: "rgba(0, 0, 0, 0.04)"
  ghost-pane-dark: "rgba(255, 255, 255, 0.04)"
typography:
  display:
    fontFamily: "Mulish, -apple-system, Roboto, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.333
  headline:
    fontFamily: "Mulish, -apple-system, Roboto, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.333
  title:
    fontFamily: "Mulish, -apple-system, Roboto, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.333
  title-sm:
    fontFamily: "Mulish, -apple-system, Roboto, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.333
  body-lg:
    fontFamily: "Mulish, -apple-system, Roboto, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Mulish, -apple-system, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Mulish, -apple-system, Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: "0px"
  control: "6px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  header: "64px"
  feed-gap: "192px"
components:
  button-primary:
    backgroundColor: "{colors.brand-terracotta}"
    textColor: "{colors.snow}"
    rounded: "{rounded.control}"
    padding: "6px 16px"
  button-follow:
    backgroundColor: "{colors.follow-green}"
    textColor: "{colors.snow}"
    rounded: "{rounded.control}"
    padding: "4px"
  empty-ghost-card:
    backgroundColor: "{colors.ghost-pane-light}"
    rounded: "{rounded.none}"
  user-card-no-photo:
    backgroundColor: "{colors.ghost-pane-light}"
    rounded: "{rounded.none}"
    padding: "16px"
  avatar:
    rounded: "{rounded.full}"
    size: "128px"
---

# Design System: geonaut (website)

## Overview

**Creative North Star: "The Two Windows"**

Every geonaut entry is two photos: you, and what you see. The site is the quiet frame around that pair. The photos supply all the colour: each selfie card is washed in a gradient from its "me" colour to its landscape colour and glows in the "me" colour. Everything the product says around it stays neutral, lowercase and short. The interface recedes so a twelve-year log of faces and places can lead.

Density is deliberately low. A feed is one selfie per screen, separated by a very large gap, read top to bottom like turning pages. Chrome is a thin fixed bar with a hamburger, the planet logo and an avatar, plus a faint footer. Pages without photos (the first-run note, empty states, sign-in) use the same neutral ground and a single column, and put one clear next step after a short message.

The site is built on MUI Joy and Tailwind with Mulish as its only typeface, in a light theme (#FAFAFA) and a dark theme (#323232) that follow the system.

**Key Characteristics:**
- Two photos per entry, side by side from md up and stacked with the selfie inset on phones.
- The photos' own colours tint the card (gradient plus glow); product UI stays neutral.
- Square content corners; only avatars and the logo are round.
- One typeface (Mulish), all-lowercase product copy, short sentences.
- One accent (terracotta) for the main action and links; green only for follow.

## Colors

The palette is near-neutral by design: two grounds, two inks, and one brand accent, because each selfie brings its own colour.

### Primary
- **Geonaut Terracotta** (#B4532A): the brand accent, the warm opposite of the sky, sea and greenery that fill most selfies. It goes on the one primary action in a view, such as "create an account", "sign in or create an account" or "upload a selfie", and it's the iOS app's tint too. It is Joy's `primary` palette (`src/config/theme.ts`, 50–900, with 500 as the solid button colour in both themes; white text is 4.99:1), so focus rings and Joy's primary variants follow it. It also colours text links (`.is-link`), the top loading bar and the unread-notification dot.
- **Terracotta Light** (#E59A79, Joy `primary.300`): terracotta as text in dark mode (links on #323232, 5.64:1). Plain #B4532A text is too dark there.

### Secondary
- **Follow Green** (#1F7A1F): only on follow actions (the profile header's "follow" and the empty profile's "follow @x"). It signals the social action that reveals private selfies. The header uses Joy's soft green variant.

### Neutral
- **Paper** (#FAFAFA): the light theme's page ground (`--background-rgb: 250,250,250`).
- **Slate Night** (#323232): the dark theme's page ground (`--background-rgb: 50,50,50`). It's a warm dark grey, not black, so the selfie glows read against it.
- **Ink** (#000000) and **Snow** (#FFFFFF): body text in light and dark themes (`--foreground-rgb`). Secondary text uses Joy's `text.secondary`.
- **Caption Light** (#EEEEEE) and **Caption Dark** (#333333): text laid over a selfie's gradient. It's light when the photo's brightness is below 120 and dark otherwise (`selfieTextColor`).
- **Emboss Gray** (#BBBBBB): the clipped, embossed text of the dashboard's empty cards (`.text-inset-shadow`), with a pale 1px highlight. Use it only for large text in dark mode; it fails contrast on Paper.
- **Ghost Pane** (4% black in light, 4% white in dark): the faint fill of empty-state ghost cards and photo-less user cards. It hints at where a photo would be.

### Named Rules
**The Borrowed Colour Rule.** Colour comes from the photos. A selfie's gradient (`--selfie-me` → `--selfie-lc`) and glow are its colour; product UI never adds decorative colour on top of a photo.

**The One Accent Rule.** Terracotta appears on at most one solid control per view, plus links. Follow green is reserved for following. No other blue or purple exists in the UI.

## Typography

**Display Font:** Mulish (with -apple-system, Roboto, sans-serif)
**Body Font:** Mulish
**Label Font:** Mulish

**Character:** one rounded, friendly geometric sans for everything. Hierarchy comes from size and weight alone, never from a second face. Mulish is forced globally (`* { font-family: var(--font-family) !important }`), so Joy components inherit it.

### Hierarchy
- **Display** (700, 2.25rem, 1.333): page titles ("geonaut", "discover", "@username") and a selfie's title on its card.
- **Headline** (700, 1.875rem, 1.333): the first-run greeting ("hi, i'm nico.") and dashboard section heads.
- **Title** (600, 1.5rem, 1.333): a selfie's subtitle, auth card titles, and user names on user cards.
- **Title Small** (600, 1.125rem, 1.333): empty-state titles ("nothing public yet").
- **Body Large** (400, 1.125rem, 1.5): the first-run story, and a profile's name. Measure at most 34rem (about 65ch).
- **Body** (400, 1rem, 1.5): running text, and empty-state bodies in secondary colour.
- **Label** (400, 0.875rem, 1.5): metadata, quiet links, result counts and helper text.

### Named Rules
**The Lowercase Rule.** Product copy is all lowercase, including titles, buttons, errors and dates. Capitals appear only in user data (names, titles, captions). The legacy "(Not found!)" style is gone; don't bring it back.

**The Aside Rule.** Parenthesised lowercase asides are part of the voice, as in "(1 result)" and "(saved in the background)". Keep them for counts and quiet notes, never for headings.

## Layout

- **Chrome:** a fixed top bar, 64px tall (`--header-height: 4rem`). It holds the hamburger and the planet logo (50px; terracotta #B4532A land on two blues, the old greens are retired) on the left and the avatar menu on the right. A faint footer (privacy · terms · made with ❤️ nico kupfer) is fixed bottom-right at 30% opacity. Inside the iOS app's web sheets (`data-in-app`), the bar and footer disappear and the header height drops to 0.
- **Feed column:** centred, 11/12 of the width on phones, 10/12 from `sm`, 8/12 from `md`. Cards are separated by a 12rem gap (`space-y-selfie`), so each selfie gets its own screen. A page title sits sticky with 25vh margins above the first card.
- **Empty pages:** when a list is empty, the title shrinks to a small header (40px margins) below the bar, so the message sits in the first screen. The "that's all folks" image is hidden.
- **Reading pages:** the first-run note and similar prose pages use one left-aligned column, 34rem at most, with 40px of top padding below the bar.
- **Breakpoints:** Tailwind defaults. The selfie card's two photos switch from stacked to side by side at `md` (768px).

## Elevation & Depth

The interface is flat except for the selfies. A selfie card glows in its own "me" colour (`0 1px 60px 20px rgb(me_color)`), a soft coloured halo that makes each entry feel lit from within. On phones, the inset selfie photo carries a 2px white border and a large shadow, so it reads as a print laid on the landscape. Nothing else casts a shadow at rest: menus and drawers use Joy's defaults, and empty states use a 4% tonal fill instead of depth.

### Shadow Vocabulary
- **Selfie Glow** (`box-shadow: 0 1px 60px 20px rgb(<me_color>)`): every selfie card, coloured per photo.
- **Print Inset** (`border: 2px solid #fff` plus Tailwind `shadow-lg`): the "me" photo laid over the landscape on phones.

### Named Rules
**The Lit-From-Within Rule.** Only selfies glow, and only in their own colour. UI surfaces stay flat.

## Shapes

Content is square: selfie cards, both photos, the ghost panes of empty states, photo-less user cards, image skeletons and the comment input all have 0 radius. Round shapes are reserved for people and identity: avatars (`rounded-full`) and the planet logo. Joy's controls keep their small stock radius (6px on buttons). The outlined Joy card on the sign-in and sign-up pages is the one rounded container left; treat it as legacy, not a pattern.

## Components

### Selfie Card (signature)
The two windows. The header strip carries the title (Display), subtitle (Title) and metadata (date, place, author) in caption colour over the gradient. Below it, two photos at 4:3 sit side by side from md up; on phones the landscape is full width and the selfie is inset bottom-left at 35% width. The love button sits on the seam between the photos (bottom-right on phones). The background is a gradient from the "me" colour to the landscape colour, in the direction the photos run, with the Selfie Glow around it. The corners are square.

### Empty State (ghost card)
Used when a feed is empty (`/`, `/users`, `/discover`, `/loves`) and for a hidden or missing selfie. It's a faint, square silhouette of a selfie card: two Ghost Panes from md up, one on phones, with the message centred over them. The message is a Title Small title, an optional Body line in secondary colour, and at most one action. A **plain** variant (the message alone, centred, 64px vertical padding) serves profiles and search tabs. There is no heading above it.

### Buttons
- **Shape:** Joy's stock radius (6px).
- **Primary:** solid terracotta (#B4532A in both themes), white text. One per view, for the action that is the point of the state.
- **Outlined neutral:** the secondary action next to a primary one (first run: "sign in").
- **Follow:** solid or soft follow green. "follow" turns into "following" (soft neutral) once tapped.
- **Quiet link:** an underlined text link at 70% opacity ("just look around"), or the terracotta `.is-link` style (#B4532A, #E59A79 in dark) for in-text links ("see discover", "sign in to see more").

### Navigation
- **Top bar:** the hamburger opens a left drawer (search, all selfies, discover and loved when signed in, users). The planet logo goes to `/` for guests and `/dashboard` for members. The avatar opens a right drawer (notifications, dashboard, upload, settings, log out); a guest sees a faint user icon that links to sign-in.
- **Search tabs:** a sticky Joy tab list with four icon tabs (photo, map pin, calendar, user), each with a "(n results)" count. Each tab's empty state is a plain-variant message.

### User Card (no photo)
A search hit for someone whose selfies the viewer can't see. It's a square Ghost Pane row with a user icon, name (Title), @username (Body) and one secondary line ("no public selfies. sign in and follow to see their private ones." for guests). The whole card links to the profile.

### First-Run Note
nico's round avatar (88px), the "hi, i'm nico." greeting (Headline), three story paragraphs (Body Large), a divider, five short points (Body, secondary), then "create an account" (primary), "sign in" (outlined) and "just look around" (quiet link). It shows once per browser.

## Do's and Don'ts

### Do:
- **Do** let each selfie's own colours carry the page: gradient `--selfie-me` → `--selfie-lc`, glow `0 1px 60px 20px`.
- **Do** keep content corners square (0px); round only avatars and the logo.
- **Do** write every product string in lowercase, short and calm, in nico's voice where he speaks.
- **Do** give each empty or blocked state one next step at most (sign in, follow, upload, discover), and none where none helps.
- **Do** check both themes (#FAFAFA and #323232) and 375px width for every new surface.
- **Do** use Heroicons for site icons, as the existing components do.

### Don't:
- **Don't** use badge or pill UI for status, counts or tags; use plain text.
- **Don't** put a heading above an empty section; the page's own title stays and the message speaks for itself.
- **Don't** add a second accent: terracotta is the accent, follow green is only for following, and no Tailwind `blue-*` or Joy stock blue belongs in the UI.
- **Don't** confirm that a private selfie exists: a hidden selfie uses exactly the same state as a missing one.
- **Don't** add rounded cards or containers around content, or nest cards.
- **Don't** add shadows to UI surfaces; only selfies glow.
