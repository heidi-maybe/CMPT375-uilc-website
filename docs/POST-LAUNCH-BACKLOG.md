# Post-Launch Backlog

Items deferred from the pre-deploy polish pass. Pick up after the polished version of the site is live on Vercel.

## Content & assets (waiting on UILC team)

- **Real staff headshots** — `/about/team` currently shows names + roles + bios but headshot Image components are commented out. Uncomment and wire up real photos when received.
- **Real board headshots + bios** — `/about/board` same pattern as team. Currently shows placeholder names/roles/bios with headshot Image components commented out.
- **Mission video** — `/about/mission` has an "Add video here" placeholder block. Needs a real video URL/embed from content team.
- **Equipment bank product photos** — equipment cards on `/equipment-loans` pull `imageUrl` from Airtable. Need real product photos uploaded to the Airtable records.
- **`/programs/deaf-asl-services` content** — full content needed; currently hidden from /programs nav listing.
- **`/programs/nursing-home-transition` detail section** — has top-level description but inner detail section is placeholder. Currently hidden from /programs nav listing.
- **Newsletter archive issues** — `/about/newsletter` lists "Placeholder Issue" items. Need real archive links once issues are sent.

## Features

- **Global search** — search button hidden in header for now. Build out client-side fuzzy search (Fuse.js or similar) over a static page index. ~1 day of work.
- **CIL information architecture** — references to "Centers for Independent Living" are scattered across `/about/mission`, `/about/advocacy`, and `/help/intake`. Decide whether to (a) build a dedicated `/about/cil` explainer page, (b) add a "CIL & Resources" item to main nav, or (c) leave as-is.
- **Real social media URLs in footer** — Facebook / Instagram / LinkedIn icons in `components/shared/Footer.tsx` currently link to `#`. Replace with real UILC social handles when received.
- **Phone number consistency** — Most of the site uses `(801) 466-5565` for the main office (matches Figma), but `app/equipment-loans/page.tsx:42` and `app/help/intake/page.tsx:19` use `(801) 466-5900`. Confirm correct number with client and unify.
