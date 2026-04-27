# Post-Launch Backlog

Items deferred from the pre-deploy polish pass. Pick up after the polished version of the site is live on Vercel.

## Content & assets (waiting on UILC team)

- **Real staff headshots** — `/about/team` currently shows names + roles + bios but headshot Image components are commented out. Uncomment and wire up real photos when received.
- **Real board headshots + bios** — `/about/board` same pattern as team. Currently shows placeholder names/roles/bios with headshot Image components commented out.
- **Mission video** — `/about/mission` has an "Add video here" placeholder block. Needs a real video URL/embed from content team.
- **Equipment bank product photos** — equipment cards on `/equipment-loans` pull `imageUrl` from Airtable. Need real product photos uploaded to the Airtable records.
- **Equipment card visual refactor** — once real product photos are in Airtable, restyle `components/help/EquipmentCard.tsx` to match the Figma equipment card design (large image area, dark navy title bar, condition pill top-right, category line, body description). Skipped pre-launch because the current compact card looks better than the Figma design when only the placeholder graphic is showing. Also: switch the `<img>` tag to `next/image` at the same time (the only remaining lint warning).
- **Voices & Stories video hosting decision** — raw interview MP4s are ~500 MB each. That's too big to commit to the repo (Git/GitHub limits, Vercel deploy size, slow loads). Pick a hosting strategy before wiring real videos to the 6 interview cards on `/voices`:
    - **YouTube/Vimeo** (recommended): upload there, embed via iframe. Free, gives free thumbnails + analytics + transcoding + accessibility captions. Requires updating `InterviewCard` in `app/voices/page.tsx` to render an iframe instead of `<video>`.
    - **Cloud storage** (S3, Cloudflare R2, Bunny.net): self-hosted but on a CDN. ~$0.01/GB/month. Update `videoSrc` to point at the CDN URL.
    - **Compressed MP4 in repo**: re-encode to ~50 MB each (H.264, 720p, lower bitrate). Total ~300 MB might still be too big for Vercel's 100 MB function bundle limit and slow on slow connections.
  Once decided, update the data array in `app/voices/page.tsx` (or refactor the card to embed) to point at the hosted videos.
- **Voices & Stories hero photo** — `/voices` now uses a 5-photo `ModelPhotoCarousel` from `/public/images/voices/`. If you want a single static hero instead of a rotating carousel, drop one image at `/public/images/voices/hero.jpg` and revert the carousel section.
- **`/programs/deaf-asl-services` content** — full content needed; currently hidden from /programs nav listing.
- **`/programs/nursing-home-transition` detail section** — has top-level description but inner detail section is placeholder. Currently hidden from /programs nav listing.
- **Newsletter archive issues** — `/about/newsletter` lists "Placeholder Issue" items. Need real archive links once issues are sent.

## Features

- **Global search** — search button hidden in header for now. Build out client-side fuzzy search (Fuse.js or similar) over a static page index. ~1 day of work.
- **CIL information architecture** — references to "Centers for Independent Living" are scattered across `/about/mission`, `/about/advocacy`, and `/help/intake`. Decide whether to (a) build a dedicated `/about/cil` explainer page, (b) add a "CIL & Resources" item to main nav, or (c) leave as-is.
- **Real social media URLs in footer** — Facebook / Instagram / LinkedIn icons in `components/shared/Footer.tsx` currently link to `#`. Replace with real UILC social handles when received.
- **Newsletter past issues** — `/about/newsletter` had a placeholder "Archive Latest Issues" section; the section is commented out for launch. To re-enable: uncomment the block in `app/about/newsletter/page.tsx` (and the `Section` import) and replace the placeholder list with real issue titles + URLs.
