"use client";

import { useState } from "react";
import Img from "@/components/Img";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

// The three flagship projects — always featured with focus.
const MAIN_SLUGS = ["smart-lockers", "flower-vending", "wasfty", "khozama-meals", "ministry-of-industry", "smart-vending-app"];

const filterCounts = {
  all: projects.length,
  app: projects.filter((p) => p.category === "app").length,
  iot: projects.filter((p) => p.category === "iot").length,
};

type Project = (typeof projects)[number];

function Media({ project, accent }: { project: Project; accent: string }) {
  const logoOnly = !project.preview && project.logo;
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        background: logoOnly
          ? `linear-gradient(145deg, ${accent} 0%, ${accent}d0 55%, ${accent}a0 100%)`
          : `linear-gradient(150deg, ${accent}22 0%, ${accent}0a 55%, var(--card) 100%)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `linear-gradient(#ffffff80 1px, transparent 1px), linear-gradient(90deg, #ffffff80 1px, transparent 1px)`,
          backgroundSize: "26px 26px",
        }}
      />
      {project.preview && (
        <Img
          src={project.preview}
          alt=""
          fill
          className={`${project.previewType === "phone" ? "object-cover object-top" : "object-cover object-center"} opacity-90 group-hover:scale-[1.03] transition-transform duration-500`}
          sizes="(max-width: 768px) 100vw, 640px"
          aria-hidden="true"
        />
      )}
      {logoOnly && (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="relative w-[70%] max-w-[240px] h-1/2">
            <Img src={project.logo!} alt="" fill className="object-contain brightness-0 invert drop-shadow-lg" sizes="240px" aria-hidden="true" />
          </div>
        </div>
      )}
      {!project.preview && !project.logo && (
        <div className="absolute inset-0 flex items-center justify-center">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4">
            <rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" />
            <path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2" />
          </svg>
        </div>
      )}
      {project.logo && project.preview && (
        <div className="absolute top-3.5 left-3.5 z-[2]">
          <div className="relative w-8 h-8 opacity-50">
            <Img src={project.logo} alt="" fill className="object-contain brightness-0 invert" sizes="32px" aria-hidden="true" />
          </div>
        </div>
      )}
      <div className="absolute top-3 right-3 z-[2]">
        <span
          className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded-md backdrop-blur-sm"
          style={
            logoOnly
              ? { backgroundColor: "rgba(255,255,255,0.2)", color: "#fff", border: "1px solid rgba(255,255,255,0.35)" }
              : { backgroundColor: `${accent}22`, color: accent, border: `1px solid ${accent}33` }
          }
        >
          {project.category === "app" ? "APP" : "IoT"}
        </span>
      </div>
    </div>
  );
}

function ViewButton({ accent }: { accent: string }) {
  return (
    <span className="inline-flex items-center gap-3 text-[15px] font-semibold text-foreground/80 group-hover:text-foreground transition-colors">
      View Project
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full transition-transform group-hover:translate-x-0.5" style={{ backgroundColor: accent }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0b0b10" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17L17 7M9 7h8v8" />
        </svg>
      </span>
    </span>
  );
}

function TechPills({ tech, max }: { tech: string[]; max: number }) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {tech.slice(0, max).map((t) => (
        <span key={t} className="px-3 py-1 text-xs font-medium rounded-full border border-foreground/15 text-foreground/50">
          {t}
        </span>
      ))}
      {tech.length > max && <span className="px-3 py-1 text-xs font-medium rounded-full text-foreground/30">+{tech.length - max}</span>}
    </div>
  );
}

/** Big hero card — used for the primary flagship (Wasfaty). */
function HeroCard({ project }: { project: Project }) {
  const accent = project.color || "#06b6d4";
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative grid md:grid-cols-2 rounded-3xl overflow-hidden bg-card transition-transform hover:-translate-y-0.5"
      style={{ boxShadow: `0 0 0 1.5px ${accent}55, 0 30px 80px -30px ${accent}55` }}
    >
      <div className="relative min-h-[280px] md:min-h-[380px]">
        <Media project={project} accent={accent} />
      </div>
      <div className="p-8 sm:p-10 flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-4">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full" style={{ backgroundColor: `${accent}20`, color: accent, border: `1px solid ${accent}40` }}>
            ★ Flagship Project
          </span>
          <span className="text-[10px] uppercase tracking-widest text-foreground/30 font-mono truncate">{project.company}</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold text-foreground/90 group-hover:text-foreground transition-colors leading-tight mb-4">
          {project.title}
        </h3>
        <p className="text-sm text-foreground/45 leading-relaxed line-clamp-3 mb-7">{project.summary}</p>
        <TechPills tech={project.tech} max={5} />
        <ViewButton accent={accent} />
      </div>
    </Link>
  );
}

/** Standard vertical card, optionally highlighted as a "main" project. */
function ProjectCard({ project, full, highlight }: { project: Project; full: boolean; highlight?: boolean }) {
  const accent = project.color || "#06b6d4";
  const highlightStyle = highlight
    ? { boxShadow: `0 0 0 1.5px ${accent}45, 0 22px 60px -28px ${accent}55` }
    : undefined;
  const baseBorder = highlight ? "border-transparent" : "border-foreground/10 hover:border-foreground/25";

  if (full) {
    return (
      <Link
        href={`/projects/${project.slug}`}
        className={`group grid md:grid-cols-2 gap-6 lg:gap-8 rounded-3xl border ${baseBorder} bg-card p-3 sm:p-4 transition-colors`}
        style={highlightStyle}
      >
        <div className="relative rounded-2xl overflow-hidden aspect-[16/10] md:aspect-auto md:min-h-[260px]">
          <Media project={project} accent={accent} />
        </div>
        <div className="flex flex-col justify-center px-2 sm:px-4 py-4">
          {highlight && <FeaturedChip accent={accent} />}
          <p className="text-[10px] uppercase tracking-widest text-foreground/30 font-mono mb-2">{project.company}</p>
          <h3 className="text-2xl font-bold text-foreground/90 group-hover:text-foreground transition-colors leading-tight mb-3">{project.title}</h3>
          <p className="text-sm text-foreground/40 leading-relaxed line-clamp-3 mb-6 max-w-lg">{project.summary}</p>
          <TechPills tech={project.tech} max={4} />
          <ViewButton accent={accent} />
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group flex flex-col rounded-3xl border ${baseBorder} bg-card p-3 sm:p-4 transition-colors h-full`}
      style={highlightStyle}
    >
      <div className="relative rounded-2xl overflow-hidden aspect-[16/10] mb-5">
        <Media project={project} accent={accent} />
      </div>
      <div className="flex flex-col flex-1 px-2 sm:px-3 pb-3">
        {highlight && <FeaturedChip accent={accent} />}
        <p className="text-[10px] uppercase tracking-widest text-foreground/30 font-mono mb-2">{project.company}</p>
        <h3 className="text-xl font-bold text-foreground/90 group-hover:text-foreground transition-colors leading-snug mb-2.5">{project.title}</h3>
        <p className="text-sm text-foreground/40 leading-relaxed line-clamp-2 mb-5">{project.summary}</p>
        <div className="mt-auto">
          <TechPills tech={project.tech} max={3} />
          <ViewButton accent={accent} />
        </div>
      </div>
    </Link>
  );
}

function FeaturedChip({ accent }: { accent: string }) {
  return (
    <span className="inline-flex w-fit items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full mb-3" style={{ backgroundColor: `${accent}18`, color: accent, border: `1px solid ${accent}35` }}>
      ★ Main Project
    </span>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "app" | "iot">("all");

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  const mains = MAIN_SLUGS.map((s) => filtered.find((p) => p.slug === s)).filter(Boolean) as Project[];
  const mainSet = new Set(mains.map((p) => p.slug));
  const rest = filtered.filter((p) => !mainSet.has(p.slug));

  const hero = mains[0];
  const otherMains = mains.slice(1);

  return (
    <section id="projects" className="py-24 px-6 border-t border-foreground/5">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-8">
          <div className="flex items-center gap-4 mb-3">
            <span className="text-2xl font-bold font-mono text-red-400">06.</span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Selected Work</h2>
            <div className="hidden sm:block flex-1 h-px bg-foreground/10 ml-4" />
          </div>
          <p className="text-foreground/35 text-sm max-w-2xl leading-relaxed">
            From mobile apps serving 50K+ users to IoT and vending systems controlling
            real hardware — production projects shipped end to end.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.08 }} className="flex flex-wrap gap-2 mb-10">
          {(["all", "app", "iot"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm rounded-lg border transition-colors ${
                filter === f ? "bg-foreground/[0.06] text-foreground border-foreground/20 font-medium" : "border-foreground/10 text-foreground/35 hover:text-foreground/70 hover:border-foreground/20"
              }`}
            >
              {f === "all" ? "All" : f === "app" ? "Mobile Apps" : "IoT & Hardware"}
              <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded ${filter === f ? "bg-foreground/10 text-foreground/60" : "bg-foreground/5 text-foreground/25"}`}>{filterCounts[f]}</span>
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            {/* ── Main projects (focus) ── */}
            {mains.length > 0 && (
              <div className="mb-14">
                <div className="flex items-center gap-3 mb-6">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/40 font-mono">Main Projects</h3>
                  <div className="flex-1 h-px bg-foreground/10" />
                </div>

                {hero && (
                  <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-6">
                    <HeroCard project={hero} />
                  </motion.div>
                )}

                {otherMains.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {otherMains.map((project, i) => (
                      <motion.div key={project.slug} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.06 }}>
                        <ProjectCard project={project} full={false} highlight />
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ── More projects ── */}
            {rest.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/40 font-mono">More Projects</h3>
                  <div className="flex-1 h-px bg-foreground/10" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {rest.map((project, i) => {
                    const full = i % 3 === 2; // editorial rhythm
                    return (
                      <motion.div
                        key={project.slug}
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: Math.min(i, 5) * 0.05 }}
                        className={full ? "md:col-span-2" : ""}
                      >
                        <ProjectCard project={project} full={full} />
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
