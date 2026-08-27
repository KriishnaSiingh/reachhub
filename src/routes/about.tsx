import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Zap, Eye, Timer, Sparkles } from "lucide-react";
import { Section, SectionHeader, Eyebrow } from "@/components/Section";
import { GhibliRobotHero } from "@/components/ui/ghibli-robot-hero";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Reach Hub" },
      {
        name: "description",
        content:
          "Reach Hub is a senior engineering studio that builds production-grade software — web, Android, and SaaS. No handoffs, no fluff, just craft.",
      },
      { property: "og:title", content: "About — Reach Hub" },
      { property: "og:description", content: "Our story, mission, and values." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const timeline = [
  {
    year: "2021",
    title: "Founded Reach Hub",
    body: "Built out of frustration with bloated agencies and offshore farms. We wanted a studio where every engineer owned the entire product — not just a ticket.",
  },
  {
    year: "2022",
    title: "First SaaS & Android ships",
    body: "Shipped our first Next.js SaaS and native Android apps with real-time data pipelines. Both still run in production.",
  },
  {
    year: "2023",
    title: "20+ projects, zero subcontracts",
    body: "Expanded our design-system engineering and architecture standards. Every project — in-house, senior, owned.",
  },
  {
    year: "2024",
    title: "Enterprise engagements",
    body: "Started multi-quarter delivery programs for high-growth tech platforms. Weekly demos, named stakeholders.",
  },
  {
    year: "2026",
    title: "50+ ships, still hands-on",
    body: "The founders still write code. The clients still get direct access. That's not changing.",
  },
];

const values = [
  {
    icon: Zap,
    title: "Quality",
    body: "If it doesn't work on day 800, we don't ship it on day 1. Every line of code is treated like it will be read by the next engineer.",
  },
  {
    icon: Eye,
    title: "Transparency",
    body: "You see everything — progress, blockers, costs. We write a Friday update every single week. No hidden project management.",
  },
  {
    icon: Timer,
    title: "Timely delivery",
    body: "We commit to dates and we meet them. When something goes sideways, you hear it the same day — not at the deadline.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    body: "We invest in staying current. New patterns, new tools, new architectures — they land in our client work, not our conference talks.",
  },
];

const differentiators = [
  {
    stat: "100%",
    label: "In-house delivery",
    copy: "Zero subcontracting, zero offshore. The team you meet is the team that builds.",
  },
  {
    stat: "24h",
    label: "Response time",
    copy: "Every inquiry, every blocker gets a real response within one working day.",
  },
  {
    stat: "5+",
    label: "Years shipping",
    copy: "We've been iterating on the same playbook since 2021 — and it works.",
  },
  {
    stat: "50+",
    label: "Productions shipped",
    copy: "Across web, Android, SaaS, and enterprise platforms in production today.",
  },
];

function About() {
  return (
    <>
      <GhibliRobotHero
        eyebrow="ABOUT REACH HUB"
        title="Engineering software the way it should be built."
        subtitle="Small senior teams. Weekly demos. No handoffs. No subcontracting. Software built to perform and scale for years."
        ctaLabel="Explore Our Work"
        ctaHref="/portfolio"
        note="A studio built on craft, owned by engineers."
        minHeight="90svh"
        lead={0.3}
      />

      {/* Mission + Vision */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="relative rounded-3xl border border-border bg-surface p-10 overflow-hidden group hover:border-primary/40 transition-colors duration-300">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative">
              <Eyebrow>Mission</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl leading-tight">
                Help ambitious teams ship software that{" "}
                <span className="text-gradient-mint">actually works.</span>
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                We work with founders, product teams, and enterprises who already know what they
                want to build. We bring the senior engineering capacity to make it happen on time
                and at quality — without the agency markup or the offshore gamble.
              </p>
            </div>
          </div>

          <div className="relative rounded-3xl border border-border bg-surface p-10 overflow-hidden group hover:border-primary/40 transition-colors duration-300">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative">
              <Eyebrow>Vision</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl leading-tight">
                The default engineering partner for India's{" "}
                <span className="text-gradient-mint">product generation.</span>
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                We want Reach Hub to be the team you call when failure isn't an option. Not the
                rescue call — the first call. The studio that builds the foundation everything else
                stands on.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Stats */}
      <Section>
        <div className="relative rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/5 via-surface to-surface overflow-hidden">
          <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] [background-size:40px_40px]" />
          <div className="relative grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-border/60">
            {differentiators.map((d) => (
              <div key={d.stat} className="p-8 md:p-10 flex flex-col gap-3">
                <div className="font-display text-5xl font-bold text-gradient-mint">{d.stat}</div>
                <div className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
                  {d.label}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{d.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Timeline */}
      <Section>
        <SectionHeader
          eyebrow="Journey"
          title={
            <>
              Where we've been,{" "}
              <span className="text-gradient-mint">where we're going.</span>
            </>
          }
        />
        <ol className="mt-14 relative space-y-12 border-l-2 border-primary/40 pl-10 md:pl-14">
          {timeline.map((t) => (
            <li key={t.year} className="relative group">
              <span className="absolute -left-[46px] md:-left-[58px] inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-primary bg-background shadow-[0_0_10px_hsl(var(--primary)/0.3)] group-hover:shadow-[0_0_16px_hsl(var(--primary)/0.5)] transition-shadow duration-300">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              </span>
              <div className="font-mono text-xs uppercase tracking-wider text-primary">{t.year}</div>
              <div className="mt-1 font-display text-2xl font-semibold">{t.title}</div>
              <p className="mt-2 max-w-2xl text-muted-foreground leading-relaxed">{t.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Values */}
      <Section>
        <SectionHeader eyebrow="What we care about" title="Four values, lived in every project." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="group relative rounded-3xl border border-border bg-surface p-8 overflow-hidden transition-all duration-300 hover:border-primary/40 hover:-translate-y-1 hover:shadow-[0_12px_40px_-10px_hsl(var(--primary)/0.25)]"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/6 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-semibold">{v.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{v.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-background via-surface to-background border border-primary/30 p-10 md:p-16 text-center">
          <div className="absolute inset-0 bg-radial-glow opacity-60" aria-hidden />
          <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,hsl(var(--border)/0.25)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.25)_1px,transparent_1px)] [background-size:50px_50px]" />
          <div className="relative">
            <Eyebrow>Let's build together</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">
              Have a project in mind?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground text-lg">
              Tell us what you're building. We'll reply within a working day with a clear plan and
              a realistic price.
            </p>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-mint px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow hover:scale-[1.03] transition-transform duration-200"
            >
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
