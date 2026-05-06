"use client";

import { useState } from "react";
import Image from "next/image";

export interface Interview {
  name: string;
  /** Short descriptor — e.g. "UILC Member", "Peer Support Specialist". */
  role?: string;
  /** One-paragraph framing of what the interview covers. */
  blurb?: string;
  youtubeId?: string;
  vimeoId?: string;
  vimeoHash?: string;
  videoSrc?: string;
  /** Per-person still. Falls back to the page-wide default. */
  posterSrc?: string;
}

interface PlaylistProps {
  interviews: Interview[];
  fallbackPoster: string;
}

function VideoEmbed({ interview }: { interview: Interview }) {
  const { name, youtubeId, vimeoId, vimeoHash, videoSrc, posterSrc } = interview;
  const title = `Video interview with ${name}`;

  if (youtubeId) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
        title={title}
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 w-full h-full border-0"
      />
    );
  }

  if (vimeoId) {
    const params = new URLSearchParams({ dnt: "1" });
    if (vimeoHash) params.set("h", vimeoHash);
    return (
      <iframe
        src={`https://player.vimeo.com/video/${vimeoId}?${params.toString()}`}
        title={title}
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
        allowFullScreen
        className="absolute inset-0 w-full h-full border-0"
      />
    );
  }

  if (videoSrc) {
    return (
      <video
        controls
        preload="none"
        poster={posterSrc}
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videoSrc} type="video/mp4" />
        Your browser doesn&rsquo;t support inline video.
      </video>
    );
  }

  return null;
}

export default function InterviewPlaylist({
  interviews,
  fallbackPoster,
}: PlaylistProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = interviews[activeIndex];

  return (
    <div>
      {/* ── Featured player ────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto">
        <div
          key={activeIndex}
          className="relative aspect-video w-full bg-black rounded-2xl overflow-hidden shadow-2xl"
        >
          <VideoEmbed interview={active} />
        </div>

        {/* Now playing — name + role + blurb */}
        <div className="mt-6 px-1">
          <h3 className="text-2xl md:text-3xl font-bold text-[var(--color-gray-900)]">
            {active.name}&rsquo;s Story
          </h3>
          {active.role && (
            <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-[var(--color-primary)]">
              {active.role}
            </p>
          )}
          {active.blurb && (
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--color-gray-700)]">
              {active.blurb}
            </p>
          )}
        </div>
      </div>

      {/* ── Thumbnail strip ────────────────────────────────────────── */}
      <div className="mt-10 max-w-5xl mx-auto">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-gray-700)] mb-3">
          More stories
        </h4>
        <ul
          aria-label="Interview playlist"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4 list-none p-0 m-0"
        >
          {interviews.map((interview, i) => {
            const isActive = i === activeIndex;
            const poster = interview.posterSrc ?? fallbackPoster;
            return (
              <li key={interview.name}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  aria-label={`Play ${interview.name}'s interview`}
                  onClick={() => setActiveIndex(i)}
                  className={[
                    "group relative w-full text-left rounded-lg overflow-hidden",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2",
                    "transition-all duration-200",
                    isActive
                      ? "ring-2 ring-[var(--color-primary)] ring-offset-2"
                      : "ring-1 ring-[var(--color-gray-200)] hover:ring-[var(--color-primary)]/60 hover:-translate-y-0.5",
                  ].join(" ")}
                >
                  <div className="relative w-full aspect-video bg-[var(--color-gray-200)]">
                    <Image
                      src={poster}
                      alt=""
                      aria-hidden="true"
                      fill
                      className={[
                        "object-cover transition-transform duration-300",
                        isActive ? "" : "group-hover:scale-105",
                      ].join(" ")}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    />
                    <div
                      className={[
                        "absolute inset-0 transition-colors",
                        isActive
                          ? "bg-[var(--color-primary)]/35"
                          : "bg-black/30 group-hover:bg-black/15",
                      ].join(" ")}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 text-[var(--color-primary)] shadow">
                        <svg
                          className="h-5 w-5 ml-0.5"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </span>
                    {isActive && (
                      <span className="absolute top-2 left-2 rounded-full bg-[var(--color-primary)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        Now playing
                      </span>
                    )}
                  </div>
                  <div className="bg-[var(--color-primary-dark)] text-white px-3 py-2.5 text-center">
                    <p className="text-sm font-bold leading-tight">
                      {interview.name}
                    </p>
                    {interview.role && (
                      <p className="text-[11px] text-white/70 mt-0.5 leading-tight">
                        {interview.role}
                      </p>
                    )}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
