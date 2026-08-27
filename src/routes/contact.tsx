import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, MessageCircle, MapPin, Send, Check, ArrowRight, Zap } from "lucide-react";
import { Section, Eyebrow } from "@/components/Section";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Reach Hub" },
      {
        name: "description",
        content:
          "Start a project with Reach Hub. Tell us what you're building — we reply within 24 hours.",
      },
      { property: "og:title", content: "Contact — Reach Hub" },
      { property: "og:description", content: "Start a project. We reply within 24 hours." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(1, "Required").max(80),
  email: z.string().trim().email("Invalid email").max(255),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  projectType: z.string().max(60).optional().or(z.literal("")),
  budget: z.string().max(60).optional().or(z.literal("")),
  message: z.string().trim().min(10, "At least 10 characters").max(2000),
});
type FormVals = z.infer<typeof schema>;

const tabs = ["Project inquiry", "General query", "Collaboration"] as const;

const contactItems = [
  {
    icon: Mail,
    label: "Email us",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    description: "Best for detailed project briefs",
  },
  {
    icon: Phone,
    label: "Call us",
    value: SITE.phone,
    href: `tel:${SITE.phone}`,
    description: "Mon–Fri, 10am–7pm IST",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Message us directly",
    href: `https://wa.me/${SITE.whatsapp.replace(/[^0-9]/g, "")}`,
    description: "Fastest response channel",
  },
  {
    icon: MapPin,
    label: "Location",
    value: SITE.location,
    href: undefined,
    description: "Remote-first, available worldwide",
  },
];

function Contact() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Project inquiry");
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormVals>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (vals: FormVals) => {
    const subject = encodeURIComponent(`[${tab}] ${vals.name} from ${vals.company || "—"}`);
    const body = encodeURIComponent(
      `Name: ${vals.name}\nEmail: ${vals.email}\nCompany: ${vals.company || "—"}\nProject type: ${vals.projectType || "—"}\nBudget: ${vals.budget || "—"}\n\n${vals.message}`,
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden min-h-[80vh] flex items-center">
        {/* Background */}
        <div className="absolute inset-0 bg-background" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] [background-size:60px_60px] opacity-60"
        />
        {/* Mint radial glow left */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 top-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[120px]"
        />
        {/* Decorative ring right */}
        <div
          aria-hidden
          className="pointer-events-none absolute right-[5%] top-1/2 -translate-y-1/2 hidden lg:block"
        >
          <div className="relative h-[420px] w-[420px]">
            <div className="absolute inset-0 rounded-full border border-primary/15 animate-[spin_30s_linear_infinite]" />
            <div className="absolute inset-6 rounded-full border border-primary/10 animate-[spin_20s_linear_infinite_reverse]" />
            <div className="absolute inset-14 rounded-full border border-primary/20" />
            <div className="absolute inset-[45%] rounded-full bg-primary/30 blur-sm" />
            {/* Dots on ring */}
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <div
                key={deg}
                className="absolute inset-0 flex items-start justify-center"
                style={{ transform: `rotate(${deg}deg)` }}
              >
                <div className="mt-1 h-1.5 w-1.5 rounded-full bg-primary/50" />
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-32 lg:px-8 w-full">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-6">
              Get in touch · {SITE.responseTime}
            </p>
            <h1 className="font-display font-bold tracking-tighter leading-[0.85]">
              <span className="block text-7xl md:text-8xl lg:text-[7rem] text-foreground">Let's</span>
              <span className="block text-7xl md:text-8xl lg:text-[7rem] text-gradient-mint">build</span>
              <span className="block text-7xl md:text-8xl lg:text-[7rem] text-foreground">together.</span>
            </h1>
            <p className="mt-10 max-w-lg text-lg text-muted-foreground leading-relaxed">
              Tell us what you're building. We'll come back with a clear plan and a realistic price
              — no fluff, no templates.
            </p>

            <div className="mt-12 flex flex-wrap gap-10 border-t border-border/60 pt-8">
              {[
                { value: "48h", label: "Quote turnaround" },
                { value: "100%", label: "In-house delivery" },
                { value: "50+", label: "Projects shipped" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="font-display text-3xl font-bold text-foreground">{s.value}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTACT CHANNELS ─── */}
      <Section className="!pb-0">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactItems.map((item) => {
            const Icon = item.icon;
            const content = (
              <div className="group relative rounded-2xl border border-border bg-surface p-6 overflow-hidden transition-all duration-300 hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-8px_hsl(var(--primary)/0.25)] h-full">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/6 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">{item.label}</div>
                  <div className="font-medium text-sm text-foreground group-hover:text-primary transition-colors duration-200">{item.value}</div>
                  <div className="mt-1 text-xs text-muted-foreground/70">{item.description}</div>
                </div>
              </div>
            );
            return item.href ? (
              <a key={item.label} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}
        </div>
      </Section>

      {/* ─── FORM + SIDEBAR ─── */}
      <Section className="!pt-10">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          {/* Form */}
          <div className="rounded-3xl border border-border bg-surface p-8 md:p-10">
            <Eyebrow>Send us a message</Eyebrow>
            <h2 className="mt-3 font-display text-2xl font-semibold">Tell us about your project</h2>

            <div className="mt-6 flex flex-wrap gap-2">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    tab === t
                      ? "border-primary bg-primary/15 text-primary shadow-[0_0_10px_hsl(var(--primary)/0.2)]"
                      : "border-border bg-background text-foreground/70 hover:text-primary hover:border-primary/40"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Your name" error={errors.name?.message}>
                  <input {...register("name")} className={inputCls} placeholder="Jane Doe" />
                </Field>
                <Field label="Email" error={errors.email?.message}>
                  <input
                    {...register("email")}
                    type="email"
                    className={inputCls}
                    placeholder="jane@company.com"
                  />
                </Field>
                <Field label="Company (optional)">
                  <input {...register("company")} className={inputCls} placeholder="Acme Inc." />
                </Field>
                <Field label="Project type (optional)">
                  <select {...register("projectType")} className={inputCls}>
                    <option value="">Select…</option>
                    <option>Web app</option>
                    <option>Android app</option>
                    <option>Web + Android</option>
                    <option>API / Integration</option>
                    <option>Audit / Migration</option>
                    <option>Other</option>
                  </select>
                </Field>
                <Field label="Budget range (optional)" className="md:col-span-2">
                  <select {...register("budget")} className={inputCls}>
                    <option value="">Select…</option>
                    <option>₹2L – ₹5L</option>
                    <option>₹5L – ₹15L</option>
                    <option>₹15L – ₹50L</option>
                    <option>₹50L+</option>
                    <option>Not sure yet</option>
                  </select>
                </Field>
              </div>
              <Field label="Tell us about your project" error={errors.message?.message}>
                <textarea
                  {...register("message")}
                  rows={6}
                  className={inputCls}
                  placeholder="Goals, timeline, tech stack preferences, anything we should know…"
                />
              </Field>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-mint px-7 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.02] disabled:opacity-60"
                >
                  {sent ? (
                    <>
                      <Check className="h-4 w-4" /> Email opened — send to finish
                    </>
                  ) : (
                    <>
                      Send message <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
                <span className="text-xs text-muted-foreground">
                  By submitting, you agree to our{" "}
                  <a href="/privacy" className="underline hover:text-foreground">
                    privacy policy
                  </a>
                  .
                </span>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="relative rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/8 to-surface p-8 overflow-hidden">
              <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,hsl(var(--border)/0.2)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.2)_1px,transparent_1px)] [background-size:30px_30px]" />
              <div className="relative">
                <div className="font-display text-lg font-semibold">{SITE.responseTime}</div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  Every inquiry gets a real reply from a senior engineer — not a template, not a
                  form letter. Usually within the same working day.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-surface p-8 space-y-5">
              <Eyebrow>What happens next</Eyebrow>
              <ol className="space-y-5">
                {[
                  { n: "01", t: "We review your brief", b: "We read every word and research your domain before replying." },
                  { n: "02", t: "We schedule a call", b: "A 30-min discovery call to align on scope and constraints." },
                  { n: "03", t: "You get a clear proposal", b: "Fixed price, defined scope, realistic timeline. No surprises." },
                ].map((s) => (
                  <li key={s.n} className="flex gap-4">
                    <span className="font-mono text-xs font-bold text-primary/60 mt-1 shrink-0">{s.n}</span>
                    <div>
                      <div className="font-semibold text-sm">{s.t}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{s.b}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-3xl border border-border bg-surface p-8">
              <Eyebrow>Not ready to commit?</Eyebrow>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                That's fine. Look at our work first, then come back when you're ready.
              </p>
              <a
                href="/portfolio"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                See our portfolio <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

const inputCls =
  "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors duration-200";

function Field({
  label,
  error,
  children,
  className = "",
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
