"use client";

import { useState, useEffect } from "react";
import Img from "@/components/Img";

type Photo = { src: string; alt: string; title: string; sub: string; tag?: string };

export default function PhotoGallery({
  photos,
  accent = "#10b981",
}: {
  photos: Photo[];
  accent?: string;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const cur = photos[active];

  // Auto-advance every 3s; re-arms on change (click) and pauses on hover.
  useEffect(() => {
    if (paused || photos.length < 2) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % photos.length), 3000);
    return () => clearTimeout(id);
  }, [active, paused, photos.length]);

  return (
    <div
      className="rounded-3xl border border-foreground/10 bg-card/60 p-4 sm:p-6 lg:p-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="grid lg:grid-cols-[minmax(0,420px)_1fr] gap-8 lg:gap-12 items-center">
        {/* Main framed image */}
        <div className="relative mx-auto w-full max-w-[420px]">
          <div
            className="absolute -inset-4 rounded-[2rem] blur-2xl opacity-40 -z-[1]"
            style={{ background: `radial-gradient(circle at 50% 30%, ${accent}55, transparent 70%)` }}
          />
          <div className="relative rounded-[1.6rem] overflow-hidden border border-foreground/15 bg-foreground/5 aspect-[3/4] shadow-[0_30px_90px_-25px_rgba(0,0,0,0.5)]">
            <Img
              key={cur.src}
              src={cur.src}
              alt={cur.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 420px"
            />
            <div className="absolute inset-0 rounded-[1.6rem] ring-1 ring-inset ring-white/10" />
          </div>
        </div>

        {/* Context + switcher */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span
              className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded"
              style={{ backgroundColor: `${accent}18`, color: accent, border: `1px solid ${accent}30` }}
            >
              {cur.tag ?? "On-Site"}
            </span>
            <span className="text-[11px] font-mono text-foreground/30">
              {String(active + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </span>
          </div>

          <h3 className="text-2xl font-bold text-foreground/90 mb-3 leading-tight">{cur.title}</h3>
          <p className="text-sm font-mono leading-relaxed max-w-md mb-8" style={{ color: `${accent}b0` }}>{cur.sub}</p>

          {/* Thumbnails */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-md">
            {photos.map((p, i) => {
              const isActive = i === active;
              return (
                <button
                  key={p.src}
                  onClick={() => setActive(i)}
                  aria-label={`Show ${p.title}`}
                  className={`group text-left rounded-xl border p-2 transition-colors ${
                    isActive ? "bg-foreground/[0.04]" : "border-foreground/10 hover:border-foreground/20"
                  }`}
                  style={isActive ? { borderColor: `${accent}66` } : undefined}
                >
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-foreground/5">
                    <Img
                      src={p.src}
                      alt=""
                      fill
                      className={`object-cover transition-opacity ${isActive ? "opacity-100" : "opacity-55 group-hover:opacity-90"}`}
                      sizes="160px"
                      aria-hidden="true"
                    />
                  </div>
                  <p className={`text-[11px] font-medium truncate mt-1.5 ${isActive ? "text-foreground/80" : "text-foreground/40"}`}>
                    {p.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
