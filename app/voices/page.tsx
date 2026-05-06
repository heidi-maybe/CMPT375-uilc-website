/**
 * Voices & Stories
 * Route: /voices
 *
 * Two sections — community photos (carousel) and member video interviews
 * (featured-player playlist).
 *
 * To add a real video for an interview, set ONE of:
 *   - vimeoId:   "123456789"   (preferred — see Hosting note below)
 *   - youtubeId: "abc123"
 *   - videoSrc:  "/videos/voices/<slug>.mp4"  (only safe for clips < ~25MB)
 *
 * Hosting note:
 *   Interview videos are ~400MB each — too large for the Vercel bundle.
 *   We host on Vimeo (Unlisted). To add a video:
 *     1. Upload at vimeo.com → set Privacy to "Hide from Vimeo" (Unlisted).
 *     2. Copy the numeric ID from the share URL.
 *        Public URL form:    vimeo.com/123456789           → vimeoId: "123456789"
 *        Unlisted URL form:  vimeo.com/123456789/abc1234567 → also set vimeoHash
 *     3. Paste into the interview entry below.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";
import ModelPhotoCarousel from "@/components/shared/ModelPhotoCarousel";
import InterviewPlaylist, {
  type Interview,
} from "@/components/voices/InterviewPlaylist";

export const metadata: Metadata = {
  title: "Voices & Stories",
  description:
    "Community voices and video interviews from members of the Utah Independent Living Center.",
};

const FALLBACK_POSTER = "/images/UILC_walking_in_staged07.jpg";

const interviews: Interview[] = [
  { name: "Steve", vimeoId: "1189592016" },
  { name: "Kim", vimeoId: "1189591881" },
  { name: "Andy", vimeoId: "1189591882" },
  { name: "Joshua", vimeoId: "1189591878" },
  { name: "Jan", vimeoId: "1189591880" },
];

export default function VoicesPage() {
  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Voices & Stories" },
        ]}
      />

      <header className="mt-6 border-b-[5px] border-[var(--color-primary-dark)] pb-3">
        <h1 className="text-4xl md:text-5xl font-black text-[var(--color-gray-900)]">
          Voices & Stories
        </h1>
      </header>

      {/* Lead paragraph — centered, sized larger so it reads as a deliberate intro */}
      <p className="mt-10 mx-auto max-w-7xl text-center text-lg md:text-xl leading-relaxed text-[var(--color-gray-700)]">
        UILC exists because of the people we serve and the staff who walk
        alongside them. The photos and conversations below are a window
        into that community — what independent living looks like when
        it&rsquo;s led by the people closest to the experience.
      </p>

      {/* ── Section 1: Community photos ─────────────────────────────── */}
      <section className="mt-20" aria-labelledby="photos-heading">
        <header className="text-center mb-10">
          <h2
            id="photos-heading"
            className="text-2xl md:text-3xl font-bold text-[var(--color-gray-900)]"
          >
            From Our Community
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 mb-5 h-1 w-16 rounded-full bg-[var(--color-secondary)]"
          />
          <p className="mx-auto max-w-2xl text-base md:text-lg leading-relaxed text-[var(--color-gray-700)]">
            A glimpse into a typical day at UILC — classes, conversations,
            and the connections that drive our peer-led approach.
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
          <ModelPhotoCarousel
            title="UILC community photos"
            slides={[
              {
                img: "/images/voices/UILC_classroom06.jpg",
                title: "Community Class",
                text: "Members participating in a classroom session at UILC.",
                alt: "Closeup photos of Utah Independent Living Center members participating in a classroom session.",
              },
              {
                img: "/images/voices/UILC_classroom04.jpg",
                title: "Connecting Together",
                text: "UILC members building independent living skills as a group.",
                alt: "Closeup photos of Utah Independent Living Center members participating in a classroom session.",
              },
              {
                img: "/images/voices/UILC_classroom_closeups012.jpg",
                title: "Members in Conversation",
                text: "Peer support is at the heart of what UILC does.",
                alt: "Utah Independent Living Center classrooms where members learn different skills from professionals.",
              },
              {
                img: "/images/voices/UILC_classroom08.jpg",
                title: "Skills Workshop",
                text: "Hands-on learning at the Utah Independent Living Center.",
                alt: "Closeup photos of Utah Independent Living Center members participating in a classroom session.",
              },
              {
                img: "/images/voices/UILC_walking_in_staged025.jpg",
                title: "Coming Together",
                text: "Members arriving for a UILC class.",
                alt: "Utah Independent Living Center members walking into the building before a professional development class.",
              },
            ]}
          />
        </div>
      </section>

      {/* ── Section 2: Member interviews ────────────────────────────── */}
      <section className="mt-20" aria-labelledby="interviews-heading">
        <header className="text-center mb-10">
          <h2
            id="interviews-heading"
            className="text-2xl md:text-3xl font-bold text-[var(--color-gray-900)]"
          >
            In Their Own Words
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 mb-5 h-1 w-16 rounded-full bg-[var(--color-secondary)]"
          />
          <p className="mx-auto max-w-2xl text-base md:text-lg leading-relaxed text-[var(--color-gray-700)]">
            We sat down with members to hear what independence means to
            them, what brought them to UILC, and what&rsquo;s next on
            their journey. Pick a story below to start watching.
          </p>
        </header>

        <InterviewPlaylist
          interviews={interviews}
          fallbackPoster={FALLBACK_POSTER}
        />
      </section>
    </div>
  );
}
