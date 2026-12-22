# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

This file covers the marketing site at userekko.com (this folder). The Rekko app itself is a Flutter app for iPhone and Android in the parent repository.

## Users

A mix, in this order:

1. **Experienced trackers:** people who already count calories and macros, often switching from MyFitnessPal or a similar app. They want targets that follow their real progress and less busywork when logging.
2. **Lifters and athletes:** people cutting, bulking or maintaining, who care about protein, training and what their wearable says about sleep and recovery.
3. **Motivated beginners:** people new to tracking who want an honest, simple way to manage their weight.

On the website, a visitor is deciding whether to try the app. The job is to understand what Rekko does differently, trust that it is honest, and start the 14-day free trial from the App Store or Google Play.

## Product Purpose

Rekko is a calorie and macro tracker. It makes logging fast (describe a meal, snap a photo, say it out loud, or scan a barcode) and adjusts targets from the user's real progress instead of a one-time formula. Success for the site is a visitor who understands the weekly check-in and starts a free trial.

## Positioning

Targets follow your real progress, and only change when you approve them. Once a week Rekko compares what you logged with how your weight trend moved, shows the numbers behind it (average intake, estimated burn, trend weight, days and weigh-ins used), and suggests new targets. Nothing changes until you approve it.

Supporting differences:
- Food estimates say how sure they are, and restaurant meals get a range instead of a fake exact number.
- Built and run by one developer who uses the app daily and answers users directly. No growth team, no investors.
- No ads, ever.

## Operating Context

- Visitors arrive from the app stores, search (including comparisons with MyFitnessPal) and word of mouth, mostly on phones.
- The app works with Apple Health and Health Connect, so with Apple Watch, Oura, WHOOP, Garmin and other devices that sync to them. What the coach sees depends on what the device shares.
- Switchers bring their history: CSV import of weight history, saved foods and daily macro totals, with any column names.
- The site is static HTML and CSS on GitHub Pages. Pushing to `main` of userekko/userekko.github.io publishes it live.

## Capabilities and Constraints

Confirmed features (as stated on the site and in the app):
- Logging by text, photo, voice and barcode. USDA data first; barcode data from Open Food Facts; confidence shown on estimates.
- Weekly check-ins: the first is ready after 8 logged days in a two-week window plus two weigh-ins. Targets never drop below safe calorie minimums.
- Smoothed weight trend and an estimated TDEE graph that updates over time.
- AI coach that answers from the user's own logged data, draws charts on demand, and factors in wearable steps, sleep and recovery. Wearable data shapes the advice, never the targets.
- CSV import from another tracker (Settings, Import).
- Pricing: one plan with every feature, $11.99 a month or $71.99 a year, 14-day free trial, bought through the App Store or Google Play.
- Company: Rekko LLC, Houston, TX.

Terminology: "weekly check-in", "trend weight", "estimated burn" / "TDEE", "targets", "coach".

## Brand Commitments

- Name: Rekko. App icon at `assets/rekko-icon.png` (from the app's `assets/app_icon.png`). Brand teal #2BB5A3, as in the app.
- Voice: plain and founder-direct. Short, concrete sentences, no hype, honest about limits. The developer speaks as "I" where it fits (the letter, contact, pricing); elsewhere the subject is Rekko or the reader.

Never:
- Make medical claims or imply medical advice. Keep the disclaimer that Rekko gives general nutrition information and is not a substitute for a doctor or registered dietitian.
- Invent proof: no user counts, ratings, testimonials, press logos or results until real ones exist.
- Use body-shaming or diet-culture imagery: no before and after bodies, no scale as shame.
- Bash competitors. Comparisons are factual, sourced and dated, as on the MyFitnessPal page.

## Evidence on Hand

- App screenshots: `screens/*.webp`: food-photo, weight-trend, tdee, coach, wearables, records and checkin-card, checkin-review, checkin-explainer (660x1434, dark mode, December 2026 captures); energy-balance (640x1327, cropped from the earlier store set). Hero video: `screens/checkin-loop.mp4` (660x1434, about 12 seconds: the Home check-in card, the check-in results, then "How is this calculated?") with poster `screens/checkin-loop-poster.webp`. Meal photo for the food logger: `screens/food-meal.webp` (600x783), the photo whose results `food-photo.webp` shows. Share image: `og-image.jpg` (1200x630). Slot guide in `screens/README.md`.
- Store captions written by the developer, for example "See your real trend, not today's noisy number." and "Track your real metabolism over time, not a one-time guess."
- The MyFitnessPal comparison, checked against MyFitnessPal's own pages on 27 November 2026.
- The developer's letter on the home page.
- Absent, never to be invented: testimonials, ratings, download or user counts, press, partner logos, outcome statistics.
- Hero: a screen recording of a weekly check-in (results, then How is this calculated?). Planned: a short recording of photo logging.

## Product Principles

1. The user decides. Rekko suggests and explains; it never changes targets on its own.
2. Show the why. Every number has its source and its confidence in view.
3. Honest over impressive. Ranges instead of fake precision, no invented proof, plain words.
4. Fast to log, slow to judge. Logging takes seconds; targets move weekly, from trends, not daily noise.
5. A person, not a growth team. The developer is reachable and speaks in their own voice.

## Accessibility & Inclusion

No formal standard has been set. Current practice on the site: WCAG 2.1 AA contrast, visible keyboard focus, reduced-motion fallbacks, and content visible without scripts. Open decision: whether to commit to WCAG 2.1 AA formally.
