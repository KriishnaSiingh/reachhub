import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Code2, Shield, Clock, Lightbulb } from "lucide-react";
import { Section, SectionHeader, Eyebrow } from "@/components/Section";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "How We Work — Reach Hub" },
      {
        name: "description",
        content:
          "Reach Hub is built on senior engineering, transparency, and craft. Learn how we work and what drives our team.",
      },
      { property: "og:title", content: "How We Work — Reach Hub" },
      { property: "og:description", content: "Senior engineering, weekly demos, and a culture of craft." },
      { property: "og:url", content: "/team" },
    ],
    links: [{ rel: "canonical", href: "/team" }],
  }),
  component: TeamPage,
});

const values = [
  {
    icon: Code2,
    title: "Senior by default",
    copy: "Every project gets a senior lead. We don't farm work to juniors and we don't subcontract.",
  },
  {
    icon: Clock,
    title: "Weekly demos",
    copy: "Friday demos with named stakeholders. It kills scope drift before it compounds.",
  },
  {
    icon: Shield,
    title: "Code review culture",
    copy: "Two-reviewer minimum on shipping code. Architecture decisions are documented.",
  },
  {
    icon: Lightbulb,
    title: "We say no",
    copy: "If the brief is wrong, we'll tell you. The point is the outcome, not the contract.",
  },
];

const principles = [
  {
    number: "01",
    title: "Craft over speed",
    body: "We'd rather take an extra week and ship something that lasts five years. Shortcuts cost twice as much to fix.",
  },
  {
    number: "02",
    title: "Direct communication",
    body: "No account managers, no layers. You talk directly to the engineers building your product.",
  },
  {
    number: "03",
    title: "Ownership mentality",
    body: "We treat your product like it's ours. Every edge case, every performance bottleneck — we care.",
  },
  {
    number: "04",
    title: "Radical transparency",
    body: "Weekly written updates, blockers surfaced immediately, costs never hidden. No surprises.",
  },
];

function TeamPage() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-radial-glow opacity-80" aria-hidden />
        {/* Decorative grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,hsl(var(--border)/0.4)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.4)_1px,transparent_1px)] [background-size:60px_60px] opacity-30"
        />
        <div className="relative mx-auto max-w-7xl px-5 pt-24 pb-20 lg:px-8 lg:pt-36 lg:pb-32">
          <Eyebrow>How we work</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold tracking-tight md:text-7xl leading-[0.9]">
            Built on{" "}
            <span className="text-gradient-mint">craft,</span>
            <br />
            driven by{" "}
            <span className="text-gradient-mint">outcomes.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Reach Hub is a tight-knit engineering studio. We don't believe in big teams and bloated
            processes — we believe in senior engineers, direct ownership, and software that holds up
            years after launch.
          </p>
        </div>
      </section>

      {/* Values */}
      <Section>
        <SectionHeader
          eyebrow="Our values"
          title={
            <>
              What we stand for in{" "}
              <span className="text-gradient-mint">every engagement.</span>
            </>
          }
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="group relative rounded-3xl border border-border bg-surface p-8 overflow-hidden transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_30px_-5px_hsl(var(--primary)/0.2)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold">{v.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{v.copy}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Principles */}
      <Section>
        <SectionHeader
          eyebrow="Our principles"
          title={
            <>
              How we actually{" "}
              <span className="text-gradient-mint">build things.</span>
            </>
          }
        />
        <div className="mt-14 grid gap-px bg-border sm:grid-cols-2 rounded-3xl overflow-hidden border border-border">
          {principles.map((p) => (
            <div
              key={p.number}
              className="group bg-surface p-8 md:p-10 transition-colors duration-300 hover:bg-primary/5"
            >
              <div className="font-mono text-4xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors duration-300">
                {p.number}
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section>
        <SectionHeader eyebrow="Our process" title="How a project flows from brief to launch." />
        <ol className="mt-14 relative space-y-12 border-l-2 border-primary/40 pl-8 md:pl-14">
          {[
            {
              step: "Discovery",
              body: "We spend the first week understanding your users, your tech constraints, and your definition of done. No code yet — just clarity.",
            },
            {
              step: "Architecture & Design",
              body: "We propose a stack, draw system diagrams, and align on the component library and API contracts before any feature work begins.",
            },
            {
              step: "Weekly delivery cycles",
              body: "Each Friday you see working software — not slides, not wireframes. Real code, real data, deployed to a staging environment.",
            },
            {
              step: "Handover & Support",
              body: "Thorough documentation, recorded walkthroughs, and a 30-day support window after launch. Your team inherits code they can own.",
            },
          ].map((item, i) => (
            <li key={item.step} className="relative">
              <span className="absolute -left-[42px] md:-left-[58px] inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary bg-background">
                <span className="h-2 w-2 rounded-full bg-primary" />
              </span>
              <div className="font-mono text-xs uppercase tracking-wider text-primary">
                Step {String(i + 1).padStart(2, "0")}
              </div>
              <div className="mt-1 font-display text-2xl font-semibold">{item.step}</div>
              <p className="mt-2 max-w-2xl text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-surface p-10 md:p-14 text-center">
          <div className="absolute inset-0 bg-radial-glow opacity-60" aria-hidden />
          <div className="relative">
            <Eyebrow>Work with us</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold md:text-4xl">
              Ready to build something great?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Tell us about your project. We'll come back within a working day with a plan and a
              realistic price.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-mint px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow"
            >
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
