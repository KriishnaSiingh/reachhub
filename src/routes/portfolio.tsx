import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Section } from "@/components/Section";
import { projects, type ProjectCategory } from "@/data/projects";
import { HoverDetailCard } from "@/components/ui/hover-detail-card";
import LunarGravityCard from "@/components/ui/lunar-gravity-card";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Reach Hub" },
      {
        name: "description",
        content:
          "Selected case studies of web and Android projects we've shipped at Reach Hub — with real metrics, tech stacks, and the problems they solved.",
      },
      { property: "og:title", content: "Portfolio — Reach Hub" },
      {
        property: "og:description",
        content: "Web, Android, SaaS, marketplaces — selected case studies with real metrics.",
      },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: Portfolio,
});

const filters: Array<"All" | ProjectCategory> = [
  "All",
  "Web",
  "Android",
  "Full-Stack",
  "SaaS",
  "E-commerce",
  "Others",
];

function Portfolio() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const list = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <section className="relative w-full min-h-screen overflow-hidden bg-black flex flex-col md:flex-row">
        {/* Left content */}
        <div className="relative z-20 flex flex-col justify-center px-8 py-24 md:py-0 md:px-16 lg:px-24 w-full md:w-[45%]">
          {/* Subtle radial glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_0%_50%,hsl(160_80%_60%/0.12),transparent)]" aria-hidden />
          <div className="relative">
            <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary mb-8">
              Our Work
            </span>
            <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.85]">
              <span className="text-zinc-50">Reach</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-300 to-zinc-600">
                Hub.
              </span>
            </h1>
            <p className="mt-8 text-lg text-zinc-400 max-w-md leading-relaxed">
              Production-grade web apps, SaaS platforms, and Android products — built by senior
              engineers who ship what they design.
            </p>
            <div className="mt-10 flex flex-wrap gap-6">
              <div className="flex flex-col">
                <span className="font-display text-3xl font-bold text-white">50+</span>
                <span className="text-xs text-zinc-500 mt-1 uppercase tracking-wider">Projects shipped</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-3xl font-bold text-white">32</span>
                <span className="text-xs text-zinc-500 mt-1 uppercase tracking-wider">Clients worldwide</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-3xl font-bold text-white">5+</span>
                <span className="text-xs text-zinc-500 mt-1 uppercase tracking-wider">Years building</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: full-height 3D canvas */}
        <div className="relative w-full md:w-[55%] h-[60vh] md:h-auto flex-1">
          <LunarGravityCard
            className="!w-full !h-full !max-w-none !rounded-none !border-0 !shadow-none !bg-black"
            title={<></>}
            description=""
          />
        </div>

        {/* Bottom fade for scroll */}
        <div className="pointer-events-none absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-30" />

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-zinc-500">
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <div className="h-8 w-px bg-gradient-to-b from-zinc-500 to-transparent animate-pulse" />
        </div>
      </section>

      <Section>
        <div className="flex flex-wrap gap-2 border-b border-border pb-6">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                active === f
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border bg-surface text-foreground/70 hover:text-primary"
              }`}
            >
              {f}
              <span className="ml-2 font-mono text-[10px] text-muted-foreground">
                {f === "All" ? projects.length : projects.filter((p) => p.category === f).length}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <HoverDetailCard
              key={p.slug}
              title={p.title}
              subtitle={p.tagline}
              url={p.demoUrl}
              images={(p as any).screenshots ?? [p.cover]}
              pills={{
                left: { text: p.category, color: "bg-blue-100", textColor: "text-blue-800" },
                sparkle: { show: true, color: "bg-purple-100 text-purple-800" },
                right: { text: String(p.year), color: "bg-green-100", textColor: "text-green-800" },
              }}
              primaryButton={{
                text: "View Live",
                color: "bg-white/90",
                hoverColor: "hover:bg-white",
                textColor: "text-gray-900",
              }}
              secondaryButton={{
                text: "Details",
                color: "bg-[#04aeec]",
                hoverColor: "hover:bg-[#0390c4]",
                textColor: "text-white",
              }}
            />
          ))}
        </div>
      </Section>
    </>
  );
}
