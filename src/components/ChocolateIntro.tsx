"use client";

import { useEffect, useRef } from "react";
import { p } from "@/lib/prefix";

/**
 * Intro video that starts playing when the page opens.
 * Browsers block autoplay WITH sound until the user interacts, so we:
 *  1) preset volume to a medium 0.5 and try to play unmuted,
 *  2) if blocked, play muted and unmute on the first click/keypress.
 */
export default function ChocolateIntro({ accent }: { accent: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.volume = 0.5;
    v.muted = false;

    const play = v.play();
    if (play && typeof play.then === "function") {
      play.catch(() => {
        // Unmuted autoplay refused — start muted, then unmute on first interaction.
        v.muted = true;
        v.play().catch(() => {});
        const unmute = () => {
          v.muted = false;
          v.volume = 0.5;
          v.play().catch(() => {});
        };
        window.addEventListener("pointerdown", unmute, { once: true });
        window.addEventListener("keydown", unmute, { once: true });
      });
    }
  }, []);

  return (
    <div
      className="relative rounded-3xl overflow-hidden border bg-black shadow-[0_30px_90px_-30px_rgba(0,0,0,0.6)]"
      style={{ borderColor: `${accent}33` }}
    >
      <video
        ref={ref}
        className="w-full h-auto block aspect-video"
        controls
        autoPlay
        loop
        playsInline
        preload="auto"
        poster={p("/images/smart-lockers/chocolate-intro-poster.jpg")}
      >
        <source src={p("/images/smart-lockers/chocolate-intro.mp4")} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
