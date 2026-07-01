"use client";

import { useState, useRef, useEffect } from "react";
import Img from "@/components/Img";
import { p } from "@/lib/prefix";

const clips = [
  {
    src: "/images/wasfty/demo-1.mp4",
    poster: "/images/wasfty/poster-1.jpg",
    title: "Dispensing Cycle",
    tag: "On the kiosk",
    desc: "The deployed machine running the full authorization-to-dispense sequence — spring motors release each medication while infrared drop sensors confirm delivery.",
  },
  {
    src: "/images/wasfty/demo-2.mp4",
    poster: "/images/wasfty/poster-2.jpg",
    title: "Patient Flow",
    tag: "Scan → collection",
    desc: "The bilingual (Arabic/English) touchscreen journey — scanning a prescription, downloading the e-Rx from NUPCO, and guiding the patient through to collection.",
  },
];

export default function WasfatyDemo({ accent }: { accent: string }) {
  const [active, setActive] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userSwitched = useRef(false);

  useEffect(() => {
    if (userSwitched.current && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [active]);

  const clip = clips[active];

  return (
    <div className="rounded-3xl border border-foreground/10 bg-card/60 p-4 sm:p-6 lg:p-8">
      <div className="grid lg:grid-cols-[minmax(0,380px)_1fr] gap-8 lg:gap-12 items-center">
        {/* Player */}
        <div className="relative mx-auto w-full max-w-[380px]">
          <div
            className="absolute -inset-4 rounded-[2rem] blur-2xl opacity-40 -z-[1]"
            style={{ background: `radial-gradient(circle at 50% 30%, ${accent}55, transparent 70%)` }}
          />
          <div className="relative rounded-[1.6rem] overflow-hidden border border-foreground/15 bg-black shadow-[0_30px_90px_-25px_rgba(0,0,0,0.7)] aspect-[9/16]">
            <video
              key={active}
              ref={videoRef}
              className="w-full h-full object-cover"
              controls
              muted
              loop
              playsInline
              preload="metadata"
              poster={p(clip.poster)}
            >
              <source src={p(clip.src)} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        {/* Context + switcher */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded" style={{ backgroundColor: `${accent}18`, color: accent, border: `1px solid ${accent}30` }}>
              {clip.tag}
            </span>
            <span className="text-[11px] font-mono text-foreground/30">
              {String(active + 1).padStart(2, "0")} / {String(clips.length).padStart(2, "0")}
            </span>
          </div>

          <h3 className="text-2xl font-bold text-foreground/90 mb-3 leading-tight">{clip.title}</h3>
          <p className="text-sm text-foreground/45 leading-relaxed max-w-md mb-8">{clip.desc}</p>

          {/* Clip switcher */}
          <div className="grid grid-cols-2 gap-3 max-w-md">
            {clips.map((c, i) => {
              const isActive = i === active;
              return (
                <button
                  key={c.src}
                  onClick={() => {
                    userSwitched.current = true;
                    setActive(i);
                  }}
                  className={`group text-left rounded-xl border p-2 transition-colors ${
                    isActive ? "border-foreground/30 bg-foreground/[0.04]" : "border-foreground/10 hover:border-foreground/20"
                  }`}
                >
                  <div className="relative aspect-video rounded-lg overflow-hidden bg-black mb-2">
                    <Img src={c.poster} alt="" fill className={`object-cover transition-opacity ${isActive ? "opacity-100" : "opacity-60 group-hover:opacity-90"}`} sizes="180px" aria-hidden="true" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: isActive ? accent : "rgba(0,0,0,0.55)" }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill={isActive ? "#0b0b10" : "#fff"}><path d="M8 5v14l11-7z" /></svg>
                      </span>
                    </span>
                  </div>
                  <p className={`text-xs font-medium truncate ${isActive ? "text-foreground/80" : "text-foreground/40"}`}>{c.title}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
