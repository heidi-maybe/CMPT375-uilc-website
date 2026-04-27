/**
 * Voices & Stories
 * Route: /voices
 *
 * Hero photo on top, then a grid of community video interviews. Cards
 * gracefully degrade when a video file isn't present yet — the poster
 * image still shows with a "video coming soon" caption.
 *
 * To add a real video for an interview:
 *   1. Drop an .mp4 at /public/videos/voices/<slug>.mp4 (H.264 web-safe)
 *   2. Drop a poster .jpg at /public/images/voices/<slug>.jpg (~1280x720)
 *   3. Set `videoSrc` and `posterSrc` in the interviews array below.
 */

import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumb from "@/components/shared/Breadcrumb";
import ModelPhotoCarousel from "@/components/shared/ModelPhotoCarousel";

export const metadata: Metadata = {
  title: "Voices & Stories",
  description:
    "Community voices and video interviews from members of the Utah Independent Living Center.",
};

interface Interview {
  /** Person's first name. Set to null for an unannounced slot. */
  name: string | null;
  /** When set, renders an HTML5 <video> with controls. */
  videoSrc?: string;
  /** Poster image shown before play. Falls back to a default UILC photo. */
  posterSrc?: string;
}

const FALLBACK_POSTER = "/images/UILC_walking_in_staged07.jpg";

const interviews: Interview[] = [
  { name: "Steve" },
  { name: "Kim" },
  { name: "Andy" },
  { name: "Joshua" },
  { name: "Jan" },
  { name: null },
];

function InterviewCard({ name, videoSrc, posterSrc }: Interview) {
  const isPlaceholder = !videoSrc;
  const poster = posterSrc ?? FALLBACK_POSTER;
  const heading = name ? `Interview with ${name}` : "Coming Soon";

  return (
    <article className="flex flex-col rounded-[15px] overflow-hidden shadow-md bg-white border border-[var(--color-gray-200)]">
      <div className="relative w-full aspect-video bg-[var(--color-gray-200)]">
        {videoSrc ? (
          <video
            controls
            preload="none"
            poster={poster}
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser doesn&rsquo;t support inline video.
          </video>
        ) : (
          <>
            <Image
              src={poster}
              alt=""
              aria-hidden="true"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/90 text-[var(--color-primary)]">
                <svg
                  className="h-8 w-8 ml-1"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </div>
          </>
        )}
      </div>
      <div className="bg-[var(--color-primary-dark)] text-white px-4 py-4 sm:py-5 text-center">
        <p className="text-lg sm:text-xl font-bold">{heading}</p>
        {isPlaceholder && (
          <p className="text-sm text-white/70 mt-1">Coming soon</p>
        )}
      </div>
    </article>
  );
}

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

      {/* ── Photo carousel ─────────────────────────────────────────── */}
      <section className="mt-10">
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
      </section>

      {/* ── Interview grid ─────────────────────────────────────────── */}
      <section className="mt-16">
        <h2 className="sr-only">Community interviews</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {interviews.map((interview) => (
            <InterviewCard key={interview.name} {...interview} />
          ))}
        </div>
      </section>
    </div>
  );
}
