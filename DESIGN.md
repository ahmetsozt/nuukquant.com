---
version: alpha
name: NUUK Quant
description: Visual identity of nuukquant.com and every NUUK surface (site, cards, mobile app, videos). Source of truth is ~/EXANTE/nuukquant-src/src/app/globals.css.
colors:
  primary: "#0165fa"
  primary-dark: "#0052d6"
  on-primary: "#ffffff"
  ink: "#0a0a0a"
  black: "#000000"
  surface-dark: "#141414"
  surface-dark-2: "#1a1a1a"
  surface-dark-3: "#222222"
  background: "#ffffff"
  fog: "#f5f5f5"
  fog-2: "#fafafa"
  tint: "#eef0f3"
  line: "#d4d4d4"
  body: "#525252"
  muted: "#6b6b6b"
  muted-on-dark: "#8f8f8f"
  soft-on-dark: "#d4d4d4"
  meta-on-dark: "#b9c4d4"
  up: "#0b7a5e"
  down: "#c4282e"
  up-on-dark: "#12a37f"
  down-on-dark: "#e5484d"
  focus-on-dark: "#6ea8ff"
  warning: "#f59e0b"
  brand-green: "#6aa84f"
typography:
  display:
    fontFamily: Manrope
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -0.02em
  headline:
    fontFamily: Manrope
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.02em
  title:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em
  body:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  kicker:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
  label:
    fontFamily: Manrope
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.4
  button:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1
  number:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: 600
    letterSpacing: -0.02em
    fontFeature: '"tnum"'
rounded:
  sm: 6px
  button: 10px
  card-sm: 12px
  input: 12px
  card: 16px
  pill: 9999px
spacing:
  unit: 4px
  xs: 8px
  sm: 12px
  md: 20px
  lg: 28px
  xl: 40px
  section: 64px
  section-lg: 96px
  page-x: 20px
  page-x-lg: 48px
  max-width: 1440px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: 16px 24px
  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.on-primary}"
  button-light:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: 16px 24px
  button-outline-dark:
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: 16px 24px
  card:
    backgroundColor: "{colors.background}"
    textColor: "{colors.body}"
    rounded: "{rounded.card}"
    padding: 28px
  card-muted:
    backgroundColor: "{colors.fog}"
    textColor: "{colors.body}"
    rounded: "{rounded.card}"
    padding: 28px
  card-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.soft-on-dark}"
    rounded: "{rounded.card}"
    padding: 28px
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    padding: 12px 16px
  header:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    height: 72px
  badge:
    backgroundColor: "{colors.fog}"
    textColor: "{colors.body}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: 4px 10px
  status-up:
    backgroundColor: "{colors.background}"
    textColor: "{colors.up}"
    typography: "{typography.number}"
  status-down:
    backgroundColor: "{colors.background}"
    textColor: "{colors.down}"
    typography: "{typography.number}"
  status-up-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.up-on-dark}"
    typography: "{typography.number}"
  status-down-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.down-on-dark}"
    typography: "{typography.number}"
  kicker:
    backgroundColor: "{colors.background}"
    textColor: "{colors.muted}"
    typography: "{typography.kicker}"
  kicker-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.meta-on-dark}"
    typography: "{typography.kicker}"
  record-dot:
    backgroundColor: "{colors.brand-green}"
    size: 6px
    rounded: 1px
---

# NUUK Quant

## Overview

A trading desk, not a fintech toy. NUUK reads like a calm, well-lit dealing room: deep black and near-black panels for the live, data-heavy moments, and clean white and fog sections for explanation. A single electric blue carries every action. Nothing glows, nothing is gradient-text, and there are no decorative blobs. Confidence comes from tabular numbers, generous whitespace and a strict palette.

The site alternates two moods. Black sections (header, hero, funnel, track record) feel like a terminal at night. White and fog sections explain things plainly and give the eye a rest. Every NUUK surface follows the same split: cards, the mobile app, video frames and emails.

## Colors

Black, electric blue, off-white. The rest is neutral greys and two status colours.

- **Primary (#0165fa):** Electric blue. The only colour for calls to action, links, focus and selection. Hover goes to **#0052d6**.
- **Ink (#0a0a0a):** Headlines on light surfaces and the base of every dark section. The header is ink.
- **Black (#000000):** Hero scenes only, fading into ink.
- **Dark surfaces (#141414, #1a1a1a, #222222):** Raised panels and cards on black sections, one step lighter per level.
- **Light surfaces (#ffffff, #f5f5f5 fog, #fafafa fog-2, #eef0f3 tint):** Page background and quiet cards.
- **Text:** body **#525252** on light, muted **#6b6b6b** for meta. On dark: soft **#d4d4d4** for body, **#b9c4d4** for kickers and meta, **#8f8f8f** for dim text.
- **Up and down:** Status colours follow the surface. On light: **#0b7a5e** green and **#c4282e** red. On dark: **#12a37f** and **#e5484d**. No single green or red reaches 4.5:1 on both white and ink, so always use the pair that matches the surface.
- **Brand green (#6aa84f):** The square dot in the logo. It is a signature mark that means "this record is current" (6px square, 1px radius). It is never a status colour or a button colour.
- **Warning (#f59e0b):** Rare, for notices only.

## Typography

One family, Manrope, everywhere. The Arabic locale switches to IBM Plex Sans Arabic with zero letter-spacing.

- Headlines are semibold (600) with tight tracking (-0.02em) and `text-wrap: balance`. Display runs 40px on mobile, 56px at lg and 64px at 2xl. Section headlines run 30, 36 and 40px.
- Body copy is 16px regular at line-height 1.5.
- Kickers sit above headlines at 13–14px medium in muted or meta colour. Sentence case, never uppercase or tracked.
- Every price, percentage, P&L or count uses tabular figures (`.num`) so columns line up and numbers don't jitter.
- Use weight 600 only. There is no 700 or 800 in the system.

## Layout

- The container is max 1440px, with side padding of 20px, then 40px at md and 48px at lg.
- Sections get 64px vertical padding, 96px at lg. Spacing comes from a 4px base unit.
- Breakpoints are lg 60rem (960px), xl 77.5rem (1240px) and 2xl 105rem (1680px). Design mobile first.
- Hero blocks are centred. Explanatory sections are left-aligned. Cards sit in a 12-column grid at lg and collapse to one column on mobile.
- The header is sticky, ink, 64px high (72px at lg), with a 40px utility bar above it on desktop.

## Elevation & Depth

Depth comes from surface steps more than shadows. On dark, raise a panel by moving it one step lighter (#141414 → #1a1a1a → #222222) and separate panels with 8% white hairlines. On light, cards use either a 5% black ring or a soft shadow (`0 4px 6px -1px rgba(0,0,0,.1)`). Hover lifts to `0 12px 24px -8px rgba(0,0,0,.18)`. Menus use a wide, light shadow.

## Shapes

Shapes are softly squared, never bubbly. Buttons use 10px, inputs 12px, cards 16px (12px when small). Pills are kept for badges, tabs and progress bars. The logo dot is the only square accent.

## Motion & Micro-interaction

- Hover states change colour, border or shadow over 200ms. They never scale or bounce.
- On scroll, sections reveal with a 16px rise and fade over 600ms on an expo ease-out.
- Floating instrument badges drift 10px over 6s, in the free-signals hero only.
- Every animation stops under `prefers-reduced-motion`.
- The focus ring is 2px, offset 2px, in primary on light and #6ea8ff on dark, and appears instantly.

## Voice & Content Strategy

- Short, direct and plain. Turkish copy should read as native Turkish built around verbs, never as a translation. English is the second language, and each language gets its own link and group.
- Results belong to the **Model portfolio**. Never call it "demo" or "hypothetical".
- Money stays in USD figures. Never promise funding amounts or guaranteed returns.
- Don't spell out weaknesses as sentences on cards. The numbers carry the story, and win rate, drawdown and profit factor always stay on the card.
- Every price shown must be a live, checked value.
- Markets are FX and crypto. BIST does not appear on new surfaces.

## Components

- **Buttons:** `button-primary` (blue, white text), `button-light` (white on dark sections), outline (white/25 border on dark, ink/20 on light) and ghost. Padding is 16×24px at md and 12×20px at sm, with an optional trailing arrow → `@src/components/ui/Button.tsx` in nuukquant-src.
- **Cards:** `card` (white with a ring or shadow), `card-muted` (fog) and `card-dark` (#141414 on black). Padding is 20–28px.
- **Inputs:** White with a 1.5px #d4d4d4 border, 12px radius and 12×16px padding. Focus turns the border primary. Text is 16px so iOS does not zoom.
- **Badges:** Fog pill with a 13px semibold label. On dark: white/10 background with soft text.
- **Signal card:** A dark panel with the instrument, side, ENTRY, SL and TP in tabular figures, and up/down colours for the result.
- **Performance and record cards:** Equity line, win rate, drawdown and profit factor, with the brand-green dot when the record is current.

## Do's and Don'ts

- Do keep primary blue as the only action colour on a screen.
- Do pick the up/down pair for the surface the number sits on.
- Do use the official logo asset (`assets/img/nuuk-logo.svg`, or `Logo.tsx` on the site). Never typeset "NUUK" in a font as a stand-in for the logo.
- Don't use purple, gradients on text, glows, emoji labels or uppercase tracked kickers.
- Don't add a second accent colour. The old cyan is now a neutral meta grey.
- Don't use brand green for buttons, success states or charts.
- Don't round cards past 16px or use pill-shaped primary buttons.
