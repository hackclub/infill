# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Teenagers in Hack Club, mostly people who already own a 3D printer, tinker with it and know some CAD. Infill asks them to design their own printer from scratch instead of building a kit. They arrive at the site wondering whether they could actually build one, then come back to the docs repeatedly over months while they design, order parts, tune and journal.

## Product Purpose

Infill is a Hack Club YSWS ("You Ship, We Ship") program: design your own 3D printer from scratch, get a Hack Club grant to buy the parts, build and tune it until it prints, then show it at SMRRF. This is the 2027 edition and the program's third year.

The site has three jobs, all counted as success:
1. **Excitement and proof.** Show visitors that teens really have done this, so they believe they can too.
2. **Signups.** Visitors enter their email, which leads to an invite to #infill on Hack Club Slack.
3. **Shipped printers.** The docs take participants all the way from setup to a working, journaled printer at the expo.

## Positioning

Infill is run by Alex Ren, a teen who designed and built Neutrino (a compact, portable printer made from scratch for under $250) and documented the whole build. The program is based on that experience. It's peer-led, written in Alex's first-person voice, and backed by Hack Club funding and a real expo at the end. Kit builds and generic maker challenges can't claim any of that.

## Operating Context

- **Flow:** sign up with an email on the landing page (stored in Airtable through `/api/signup`) → join #infill on Slack → create a printer repo with a `JOURNAL.md` → add the journal to the site's config so it's published → design → order parts with the grant → tune until a benchy prints → ship or carry the printer to SMRRF.
- **Hours** are tracked by journaling, as described in the Hack Club hardware codex.
- **Docs** (Starlight) cover the outline, schedule, printer ideas, design tips, resources and FAQ.

## Capabilities and Constraints

- Astro static site with Starlight docs, built with the Node adapter and deployed at uk.infill.hackclub.com. Only `src/pages/api/*` runs server-side.
- Rules from the docs: a $300 HCB grant that covers everything funded by HQ, including tax and shipping. Total printer value must stay under $500, excluding printed parts. Solo projects only, no teams. Owning a printer isn't required but is strongly recommended.
- **Open:** the 2027 dates and SMRRF details. The schedule page still shows the 2026 RMRRF timeline and the landing page says "due April 10, 2026"; both are stale and must be updated, not reused.
- **Open:** the footer copy is still the placeholder `FOOTERTEXT`.

## Brand Commitments

- Part of Hack Club. The landing page links the Hack Club 2026 badge (`public/images/hack-club-2026.svg`).
- The name is "Infill", a pun on "in-fill the gaps you see in 3D printing".
- Voice: casual, first person, lowercase in places and self-deprecating ("do you have questions? wow. So do I"), written by a peer and not an institution.

## Evidence on Hand

- A YouTube video of the first Infill: "He Designed His Own 3D Printer...at 14 y/o" (id `5G_g6yMLbMs`).
- A background video (`public/video/bg_video.mp4`) and hero photos in `src/assets/hero/`.
- The Neutrino build at theopenary.com/neutrino.
- **Missing:** gallery content of past participants' printers, participant counts and quotes. Don't invent stats, testimonials or past printers.

## Product Principles

1. **Proof over promise.** Real printers, real builders and real footage make the case, not adjectives.
2. **A peer is talking.** Keep Alex's first-person, informal voice. Never sound like corporate marketing.
3. **Respect what the audience knows.** Readers already own and use printers, so skip the basics and give them the hard-won specifics.
4. **The docs carry people to the finish.** Every page should move a participant toward a working printer at SMRRF.
