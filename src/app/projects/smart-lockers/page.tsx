import Link from "next/link";
import Img from "@/components/Img";
import ChocolateIntro from "@/components/ChocolateIntro";
import SmartLockersClient from "./SmartLockersClient";

const GOLD = "#c6a24a";

export const metadata = {
  title: "Chocolate & Gifts — Smart Gifting Machines | Ashraf Mohamed",
};

export default function SmartLockersPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ── Hero — Chocolate & Gifts (gold theme) ── */}
      <div className="relative overflow-hidden">
        {/* Grid background */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `linear-gradient(rgba(198,162,74,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(198,162,74,0.35) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[120px]" style={{ backgroundColor: `${GOLD}18` }} />

        <div className="absolute top-0 left-0 right-0 z-10">
          <div className="mx-auto max-w-6xl px-6 py-5">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-sm text-foreground/50 hover:text-foreground transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
              Back to Projects
            </Link>
          </div>
        </div>

        <div className="relative z-[1] mx-auto max-w-6xl px-6 pt-28 pb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono uppercase tracking-widest rounded-full border" style={{ backgroundColor: `${GOLD}15`, borderColor: `${GOLD}30`, color: GOLD }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: GOLD }} />
              IoT &middot; Luxury Retail
            </span>
            <span className="px-3 py-1.5 text-xs font-mono uppercase tracking-widest rounded-full bg-foreground/5 border border-foreground/10 text-foreground/50">
              MOGAH ALTHAQAH EST
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
            Chocolate
            <span style={{ color: GOLD }}> &amp; Gifts</span>
          </h1>
          <p className="text-lg md:text-xl mt-2 font-light" style={{ color: `${GOLD}b0` }}>
            Smart self-service gifting machines
          </p>
          <p className="text-base md:text-lg text-foreground/50 mt-5 max-w-2xl leading-relaxed">
            An elegant smart-locker wall for luxury retail and hotel lobbies. Each transparent
            locker holds curated chocolates, flower arrangements, and gift boxes — the customer
            scans the QR code on a locker to pay, and that door unlocks instantly. Built on
            Raspberry Pi with RS485 lock control and MQTT cloud connectivity.
          </p>

          <div className="flex flex-wrap gap-2 mt-8">
            {["QR Payments", "Python", "Raspberry Pi", "RS485", "MQTT", "Kerong Boards", "Smart Locker", "Backend API"].map((t) => (
              <span key={t} className="px-3 py-1.5 text-xs font-mono bg-foreground/5 border border-foreground/10 rounded-full text-foreground/60">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Intro video — plays on open */}
        <div className="relative z-[1] mx-auto max-w-6xl px-6 pb-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: GOLD }} />
            <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground/30 font-mono">Intro — See It In Action</h2>
          </div>
          <ChocolateIntro accent={GOLD} />
        </div>

      </div>

      {/* ── Client-side animated sections ── */}
      <SmartLockersClient />

      {/* ── Product showcase image ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 border-t border-foreground/5">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: GOLD }} />
          <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground/30 font-mono">The Machine</h2>
        </div>
        <div className="relative rounded-3xl overflow-hidden border" style={{ borderColor: `${GOLD}30` }}>
          <Img
            src="/images/smart-lockers/chocolate-gifts.jpg"
            alt="Chocolate & Gifts smart-locker wall — chocolates, flowers, and gift boxes with QR unlock"
            width={1600}
            height={1200}
            className="w-full h-auto"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
        </div>
      </section>

      {/* ── Footer nav ── */}
      <section className="border-t border-foreground/10">
        <div className="mx-auto max-w-6xl px-6 py-12 flex items-center justify-between">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-foreground/40 hover:text-foreground transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
            All Projects
          </Link>
          <a href="#" className="inline-flex items-center gap-2 text-sm text-foreground/40 hover:text-foreground transition-colors">
            Back to Top
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
          </a>
        </div>
      </section>
    </main>
  );
}
