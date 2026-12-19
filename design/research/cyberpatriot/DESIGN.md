# CyberPatriot: national youth cyber education program (parent and school trust)

**Why it is here:** CyberPatriot is the Air & Space Forces Association's national youth cyber program, with a **middle school division**. Schools and parents already trust it. Its home page is plain and dated, but it does three trust things SparkWrist currently does not: it **shows the dates** of the season up front, it **names the adult organisation** under the program name, and it gives a **phone number, email and street address**.

## Capture context

| File | URL | What it shows |
| --- | --- | --- |
| `screenshot-home.png` (1440x1142) | https://www.uscyberpatriot.org/ | Home page |
| `page-home.md`, `branding-home.json` | same | |

Captured 2026-12-19, 1440 viewport. Competition, camp and registration pages were not captured.

## Tokens (extracted)

| Role | Value |
| --- | --- |
| Primary (buttons, headings, links) | `#0558AE` |
| Header / footer | navy `#19304C` |
| Fonts | Oswald (condensed headings, nav), Helvetica (body) |
| Sizes | h1 32px, h2 24px, body 16px |
| Buttons | square corners (0px), solid `#0558AE`, 1px white border |

## Layout and section order

1. **Navy header (≈180px):** round seal logo left; program name in large condensed caps; under it "The National Youth Cyber Education Program"; under that, small: **"An Air & Space Forces Association Program"**. Right: two stacked square buttons, **"Volunteer Sign In"** and **"Register Now"**. Nav row along the bottom edge: CyberPatriot Competition, AFA CyberCamps, Cyber Security Awareness, In The Media, About Us.
2. **Hero image = the season schedule** (left ≈70%): "Registration opens June 2 · Round 1: October 22-25 · Round 2 and Intro Round: November 12-15 · State Round: December 10-13 · Semifinals: January 21-23 · National Finals: March 12-16". Right ≈25%: a "REMINDERS" sidebar heading (empty at capture time).
3. "WHAT IS CYBERPATRIOT?" in blue caps, then three paragraphs: one-sentence definition with the parent org; what the core competition is ("puts high school and middle school students in charge of securing virtual networks"); the other programs.
4. **Navy footer:** parent org logo; "CyberPatriot, 1201 Joyce Street, C6, Arlington, VA 22202"; "877-885-5716"; "info@uscyberpatriot.org"; social icons; privacy links.

## Imagery

- The only image is a schedule graphic with circuit-line decoration. No photos of kids on the home page.

## What is weak (do not copy)

- Dates are baked into an image (not readable by screen readers, not selectable, not translatable).
- The empty "Reminders" sidebar looks broken.
- Dated WordPress look; dense paragraphs.

## Patterns worth taking for SparkWrist

1. **The schedule is the hero.** Where: SparkWrist home, directly under the headline: the six workshop dates (day and time), Showcase Day, and the sign-up deadline, as real text. Why for a parent: our journeys doc found parents **cannot find which days or dates** the workshops are; a dated list answers "can we make it?" in five seconds.
2. **"A ___ program" line directly under the name.** Where: SparkWrist logo lockup or hero: "A Bridgeland High School FBLA project, supervised by Mr. Thomas Mosely and Mr. Rayvan Watson". Why: tells a parent which adults answer for it.
3. **Two separate top-right buttons for two audiences: "Register Now" and "Volunteer/Leader Sign In".** Where: SparkWrist header: "Sign up" (parents) and "Log in" (students and leaders), never one button for both. Why: stops parents landing on the student login.
4. **Footer with a real email (and school address) in plain text.** Where: every SparkWrist page. Why: a parent who wants to ask a question needs a channel that is not a chatbot.

## Unresolved

- Registration flow and camp pages not captured.
