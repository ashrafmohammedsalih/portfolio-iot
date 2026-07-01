import Link from "next/link";
import Img from "@/components/Img";
import { projects } from "@/data/portfolio";
import WasfatyDemo from "@/components/WasfatyDemo";

export const metadata = {
  title: "Wasfaty — Automated Medication Dispensing | Ashraf Mohamed",
};

const ACCENT = "#38bdf8"; // sky — pharmacy/health feel

const project = projects.find((p) => p.slug === "wasfty")!;

const steps = [
  { n: "01", title: "Scan / Enter Rx", desc: "Patient scans the prescription QR code or enters the reference number from their SMS with their National ID." },
  { n: "02", title: "Download eRx", desc: "The kiosk pulls the e-prescription from Saudi Arabia's national Wasfaty (NUPCO) Hub over secure APIs." },
  { n: "03", title: "Authorize", desc: "Runs the full 9-step Wasfaty cycle — trade advisor, patient history, payer authorization, and claim submission." },
  { n: "04", title: "Dispense", desc: "Spring motors release each medication; infrared drop sensors verify delivery and auto-retry on a miss." },
  { n: "05", title: "Collect & Label", desc: "Bilingual (Arabic/English) thermal labels print with drug name, dosage, and instructions for pickup." },
];

export default function WasfatyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ── Hero ── */}
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `linear-gradient(${ACCENT}55 1px, transparent 1px), linear-gradient(90deg, ${ACCENT}55 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[120px]" style={{ backgroundColor: `${ACCENT}18` }} />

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
            <span className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono uppercase tracking-widest rounded-full border" style={{ backgroundColor: `${ACCENT}15`, borderColor: `${ACCENT}30`, color: ACCENT }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: ACCENT }} />
              IoT &middot; Healthcare
            </span>
            <span className="px-3 py-1.5 text-xs font-mono uppercase tracking-widest rounded-full bg-foreground/5 border border-foreground/10 text-foreground/50">
              MOGAH ALTHAQAH EST
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
            Wasfaty
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-400"> Pharmacy Kiosk</span>
          </h1>
          <p className="text-lg md:text-xl text-sky-400/60 font-light mt-2">
            Automated self-service medication dispensing — integrated with Saudi Arabia&apos;s national e-Prescribing platform (NUPCO)
          </p>
          <p className="mt-6 text-base md:text-lg text-foreground/50 leading-relaxed max-w-2xl">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-2 mt-10">
            {project.tech.map((t) => (
              <span key={t} className="px-3 py-1.5 text-xs font-mono bg-foreground/5 border border-foreground/10 rounded-full text-foreground/60">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Live Demo (videos) ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 border-t border-foreground/5">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: ACCENT }} />
          <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground/30 font-mono">Live Demo — Kiosk in Action</h2>
        </div>
        <p className="text-foreground/40 text-sm max-w-2xl mb-10">
          Recorded on the deployed machine — a patient scanning a prescription, the authorization cycle, and automated dispensing with drop verification.
        </p>

        <WasfatyDemo accent={ACCENT} />
      </section>

      {/* ── On-site photos ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 border-t border-foreground/5">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: ACCENT }} />
          <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground/30 font-mono">Deployed On-Site — The Machine</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <figure className="relative md:col-span-1 aspect-[3/4] rounded-2xl overflow-hidden border border-foreground/10">
            <Img src="/images/wasfty/machine-1.jpeg" alt="Wasfaty self-service pharmacy kiosk — front view" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
            <figcaption className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-white text-sm font-medium">Pharmacy Kiosk — Front</p>
              <p className="text-white/50 text-xs font-mono">Touchscreen · QR scanner · pickup tray</p>
            </figcaption>
          </figure>
          <figure className="relative md:col-span-2 aspect-[16/10] rounded-2xl overflow-hidden border border-foreground/10">
            <Img src="/images/wasfty/machine-2.jpeg" alt="Wasfaty kiosk deployed on location" fill className="object-cover" sizes="(max-width: 768px) 100vw, 66vw" />
            <figcaption className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-white text-sm font-medium">Deployed at Location</p>
              <p className="text-white/50 text-xs font-mono">YS spring vending platform · Android kiosk</p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── Recognized by NUPCO ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 border-t border-foreground/5">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: ACCENT }} />
          <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground/30 font-mono">Recognized by NUPCO</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center rounded-3xl border border-foreground/10 bg-card p-4 sm:p-6 lg:p-8">
          {/* Official poster */}
          <a
            href="https://www.linkedin.com/feed/update/urn:li:activity:7469659129435840512/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block mx-auto w-full max-w-[440px] rounded-2xl overflow-hidden border border-foreground/10"
          >
            <Img
              src="/images/wasfty/nupco-post.jpg"
              alt="NUPCO announcement of the Wasfaty smart self-service pharmacy (الصيدلية الذكية — آلة الصرف الذاتي)"
              width={1080}
              height={1380}
              className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 440px"
            />
          </a>

          {/* Context */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded" style={{ backgroundColor: `${ACCENT}18`, color: ACCENT, border: `1px solid ${ACCENT}30` }}>
                Featured
              </span>
              <span className="text-[11px] font-mono text-foreground/40">NUPCO · National Unified Procurement Co.</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground/90 leading-snug mb-3">
              Smart Self-Service Pharmacy — الصيدلية الذكية
            </h3>
            <p className="text-sm text-foreground/45 leading-relaxed mb-6 max-w-md">
              NUPCO announced the <strong className="text-foreground/70">&ldquo;آلة الصرف الذاتي&rdquo;</strong> (self-service dispensing machine)
              under the Wasfaty program — a modern innovation helping pilgrims (ضيوف الرحمن)
              access their prescriptions with ease, as part of the <em>حج بصحة</em> initiative.
            </p>

            <ul className="space-y-2.5 mb-8">
              {[
                "Dispenses medical prescriptions easily and quickly",
                "Enables video consultation with a doctor",
                "Deployed for the Hajj season under Health Holding",
              ].map((t) => (
                <li key={t} className="flex gap-2.5 text-sm text-foreground/50">
                  <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: ACCENT }} />
                  {t}
                </li>
              ))}
            </ul>

            <a
              href="https://www.linkedin.com/feed/update/urn:li:activity:7469659129435840512/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-foreground/[0.05] border border-foreground/15 text-foreground/80 hover:border-foreground/30 hover:text-foreground transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              View post on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 border-t border-foreground/5">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: ACCENT }} />
          <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground/30 font-mono">How It Works</h2>
        </div>
        <p className="text-foreground/40 text-sm max-w-2xl mb-10">
          From prescription scan to medication collection — a full pharmacy counter, automated.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl border border-foreground/10 bg-card p-5">
              <div className="text-sm font-mono font-bold mb-3" style={{ color: ACCENT }}>{s.n}</div>
              <h3 className="text-sm font-semibold text-foreground/85 mb-2">{s.title}</h3>
              <p className="text-xs text-foreground/40 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Key Highlights ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 border-t border-foreground/5">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: ACCENT }} />
          <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground/30 font-mono">Key Highlights</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {project.highlights.map((h, i) => (
            <div key={i} className="flex gap-4 p-4 rounded-xl bg-card border border-foreground/10 hover:border-foreground/20 transition-colors">
              <span className="mt-0.5 shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold font-mono" style={{ backgroundColor: `${ACCENT}22`, color: ACCENT }}>
                {i + 1}
              </span>
              <p className="text-sm text-foreground/50 leading-relaxed">{h}</p>
            </div>
          ))}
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
