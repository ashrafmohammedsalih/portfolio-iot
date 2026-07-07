import Link from "next/link";
import Img from "@/components/Img";
import { projects } from "@/data/portfolio";

const ROSE = "#d18aa4";

export const metadata = {
  title: "Flower Vending Machines | Ashraf Mohamed",
};

const project = projects.find((p) => p.slug === "flower-vending")!;

export default function FlowerVendingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ── Hero ── */}
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `linear-gradient(rgba(209,138,164,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(209,138,164,0.35) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[120px]" style={{ backgroundColor: `${ROSE}18` }} />

        <div className="absolute top-0 left-0 right-0 z-10">
          <div className="mx-auto max-w-6xl px-6 py-5">
            <Link href="/#projects" className="inline-flex items-center gap-1.5 text-sm text-foreground/50 hover:text-foreground transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
              Back to Projects
            </Link>
          </div>
        </div>

        <div className="relative z-[1] mx-auto max-w-6xl px-6 pt-28 pb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono uppercase tracking-widest rounded-full border" style={{ backgroundColor: `${ROSE}15`, borderColor: `${ROSE}30`, color: ROSE }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: ROSE }} />
              IoT &middot; Luxury Retail
            </span>
            <span className="px-3 py-1.5 text-xs font-mono uppercase tracking-widest rounded-full bg-foreground/5 border border-foreground/10 text-foreground/50">
              MOGAH ALTHAQAH EST
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
            Flower
            <span style={{ color: ROSE }}> Vending Machines</span>
          </h1>
          <p className="text-lg md:text-xl mt-2 font-light" style={{ color: `${ROSE}b0` }}>
            Smart self-service flower walls
          </p>
          <p className="text-base md:text-lg text-foreground/50 mt-5 max-w-2xl leading-relaxed">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-2 mt-8">
            {project.tech.map((t) => (
              <span key={t} className="px-3 py-1.5 text-xs font-mono bg-foreground/5 border border-foreground/10 rounded-full text-foreground/60">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Product showcase — image 2/3 + details panel 1/3 (brochure style) */}
        <div className="relative z-[1] mx-auto max-w-6xl px-6 pb-20">
          <div className="grid md:grid-cols-3 items-stretch rounded-3xl overflow-hidden border border-foreground/10">
            {/* Image — 2/3, shown in full */}
            <div className="md:col-span-2 bg-black/20">
              <Img
                src="/images/flowers/flowers-wall.jpg"
                alt="Flower vending machine — a smart-locker wall of fresh bouquets with QR unlock"
                width={1701}
                height={1707}
                className="w-full h-auto"
                priority
                sizes="(max-width: 768px) 100vw, 66vw"
              />
            </div>

            {/* Details — 1/3 */}
            <div
              className="md:col-span-1 p-7 sm:p-8 flex flex-col justify-center text-white"
              style={{ background: "linear-gradient(160deg, #1e5fa8 0%, #2597b3 55%, #34c0c0 100%)" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/15 border border-white/25">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 9c0-3 1.5-5 0-7-1.5 2 0 4 0 7zM12 15c0 3-1.5 5 0 7 1.5-2 0-4 0-7zM9 12c-3 0-5-1.5-7 0 2 1.5 4 0 7 0zM15 12c3 0 5 1.5 7 0-2-1.5-4 0-7 0z" />
                  </svg>
                </span>
                <div>
                  <p className="text-base font-bold" dir="rtl">مكائن البيع الذاتي للزهور</p>
                  <p className="text-base font-bold">Flower Vending Machines</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-white/90 mb-4">
                A smart self-service flower wall — an illuminated grid of transparent lockers, each
                showcasing a fresh bouquet. Customers scan the QR code on a locker to pay, and that
                door unlocks instantly.
              </p>
              <p className="text-sm leading-relaxed text-white/80">
                Built on the same smart-locker platform as Chocolate &amp; Gifts: a Raspberry Pi agent
                driving lock boards over RS485, MQTT cloud connectivity, cashless QR purchase, and
                climate control to keep every bouquet fresh.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Key Highlights ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 border-t border-foreground/5">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: ROSE }} />
          <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground/30 font-mono">Key Highlights</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {project.highlights.map((h, i) => (
            <div key={i} className="flex gap-4 p-4 rounded-xl bg-card border border-foreground/10 hover:border-foreground/20 transition-colors">
              <span className="mt-0.5 shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold font-mono" style={{ backgroundColor: `${ROSE}22`, color: ROSE }}>
                {i + 1}
              </span>
              <p className="text-sm text-foreground/50 leading-relaxed">{h}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Same platform ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 border-t border-foreground/5">
        <div className="rounded-3xl border border-foreground/10 bg-card p-8 sm:p-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded" style={{ backgroundColor: `${ROSE}18`, color: ROSE, border: `1px solid ${ROSE}30` }}>
              Same Platform
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground/90 mb-3 leading-snug">
            Built on the same smart-locker engine as Chocolate &amp; Gifts
          </h3>
          <p className="text-sm text-foreground/45 leading-relaxed max-w-2xl mb-6">
            The flower wall runs the exact same technology stack — an addressable grid of
            transparent lockers, a Raspberry Pi control agent driving Kerong lock boards over
            RS485 serial, MQTT cloud connectivity, and QR-per-locker cashless purchase. Only the
            product changes; the engineering is identical. See the full technical deep-dive
            (architecture, RS485 protocol, hardware stack, and scaling) on the Chocolate &amp;
            Gifts project.
          </p>
          <Link
            href="/projects/smart-lockers"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-foreground/[0.05] border border-foreground/15 text-foreground/80 hover:border-foreground/30 hover:text-foreground transition-colors"
          >
            View Chocolate &amp; Gifts — technical deep-dive
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </Link>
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
