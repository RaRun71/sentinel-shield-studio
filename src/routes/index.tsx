import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Bug,
  CheckCircle2,
  Github,
  GraduationCap,
  Linkedin,
  Menu,
  Radar,
  ShieldCheck,
  Siren,
  Twitter,
  X,
  type LucideIcon,
} from "lucide-react";

import { contactSchema, type ContactValues } from "@/lib/contact-schema";

const TITLE = "SentinelShield — Cybersecurity that never sleeps";
const DESCRIPTION =
  "SentinelShield defends your business with penetration testing, 24/7 SOC monitoring, incident response and security awareness training.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const SERVICES: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Bug,
    title: "Penetration Testing",
    description:
      "Our ethical hackers attack your systems the way real adversaries would — and show you how to close every gap.",
  },
  {
    icon: Radar,
    title: "SOC Monitoring",
    description:
      "Analysts watch your network around the clock, spotting and stopping threats before they become breaches.",
  },
  {
    icon: Siren,
    title: "Incident Response",
    description:
      "When something goes wrong, our rapid-response team contains the attack, restores operations and finds the root cause.",
  },
  {
    icon: GraduationCap,
    title: "Security Awareness Training",
    description:
      "Hands-on sessions and phishing simulations that turn your employees into your strongest line of defence.",
  },
];

const STATS = [
  { value: "24/7", label: "Threat monitoring" },
  { value: "<15 min", label: "Response time" },
  { value: "500+", label: "Clients protected" },
];

const SOCIALS = [
  { href: "https://www.linkedin.com", label: "LinkedIn", icon: Linkedin },
  { href: "https://x.com", label: "X (Twitter)", icon: Twitter },
  { href: "https://github.com", label: "GitHub", icon: Github },
];

function Logo() {
  return (
    <a href="#home" className="flex items-center gap-2 text-lg font-bold tracking-tight">
      <ShieldCheck className="size-7 text-neon" aria-hidden="true" />
      <span>
        Sentinel<span className="text-gradient-neon">Shield</span>
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Logo />
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium text-muted-foreground">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-neon">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="btn-ghost-neon size-10 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-6 py-2 text-sm font-medium">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-3 text-muted-foreground transition-colors hover:text-neon"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        className="glow-orb absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-24 text-center sm:py-36">
        <p className="inline-flex items-center gap-2 rounded-full border bg-surface/70 px-4 py-1.5 font-mono text-xs text-cyan">
          <span className="pulse-dot size-2 rounded-full bg-neon" aria-hidden="true" />
          All systems monitored
        </p>
        <h1 className="mx-auto mt-8 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
          Stay one step ahead of <span className="text-gradient-neon">every threat</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          SentinelShield finds your weak spots, watches your network day and night, and responds
          the moment something looks wrong.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#contact" className="btn-neon px-7 py-3.5">
            Get a free security check
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a href="#services" className="btn-ghost-neon px-7 py-3.5">
            Our services
          </a>
        </div>
        <dl className="mx-auto mt-20 grid max-w-3xl grid-cols-1 gap-8 border-t pt-10 sm:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="font-mono text-3xl font-medium text-neon">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function SectionHeading({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-sm text-cyan">{kicker}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      <p className="mt-4 text-lg text-muted-foreground">{text}</p>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        kicker="// services"
        title="Protection at every layer"
        text="Four services that cover you before, during and after an attack."
      />
      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map(({ icon: Icon, title, description }) => (
          <li key={title}>
            <article className="card-neon h-full p-6">
              <div className="flex size-12 items-center justify-center rounded-lg border bg-background text-neon">
                <Icon className="size-6" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-lg font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-y bg-surface/50">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center">
        <SectionHeading
          kicker="// about"
          title="Built by defenders, trusted by leaders"
          text="SentinelShield was founded by former security researchers and incident responders who were tired of seeing companies learn about breaches from the news. We work as an extension of your team — clear advice, fast action, no jargon."
        />
        <ul className="space-y-4">
          {[
            "Certified experts with real-world attack experience",
            "A dedicated contact who knows your systems",
            "Clear reports your whole leadership team can act on",
          ].map((item) => (
            <li key={item} className="flex items-start gap-4 rounded-xl border bg-background/60 p-5">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-neon" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type FieldErrors = Partial<Record<keyof ContactValues, string>>;

const EMPTY: ContactValues = { name: "", email: "", message: "" };

function Contact() {
  const [values, setValues] = useState<ContactValues>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);

  function update(field: keyof ContactValues, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => {
      const next = { ...e };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const next: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ContactValues | undefined;
        if (field && !next[field]) next[field] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setValues(EMPTY);
    setSent(true);
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            kicker="// contact"
            title="Let's secure your business"
            text="Tell us what you need and one of our specialists will get back to you within one business day."
          />
          <address className="mt-10 space-y-2 font-mono text-sm not-italic text-muted-foreground">
            <p>
              <a href="mailto:hello@sentinelshield.example" className="hover:text-neon">
                hello@sentinelshield.example
              </a>
            </p>
            <p>Emergency hotline: +1 (555) 010-0199</p>
          </address>
        </div>

        {sent ? (
          <div role="status" className="card-neon flex flex-col items-start justify-center p-8">
            <CheckCircle2 className="size-10 text-neon" aria-hidden="true" />
            <h3 className="mt-5 text-2xl font-semibold">Message received</h3>
            <p className="mt-2 text-muted-foreground">
              Thank you — we'll be in touch within one business day.
            </p>
            <button
              type="button"
              className="btn-ghost-neon mt-6 px-5 py-2.5 text-sm"
              onClick={() => setSent(false)}
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="card-neon space-y-5 p-8">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={100}
                placeholder="Jane Doe"
                className="field-neon"
                value={values.name}
                onChange={(e) => update("name", e.target.value)}
                aria-invalid={errors.name ? "true" : "false"}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p id="name-error" className="mt-2 text-sm text-destructive">
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={255}
                placeholder="jane@company.com"
                className="field-neon"
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p id="email-error" className="mt-2 text-sm text-destructive">
                  {errors.email}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                maxLength={1000}
                placeholder="How can we help?"
                className="field-neon resize-y"
                value={values.message}
                onChange={(e) => update("message", e.target.value)}
                aria-invalid={errors.message ? "true" : "false"}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && (
                <p id="message-error" className="mt-2 text-sm text-destructive">
                  {errors.message}
                </p>
              )}
            </div>
            <button type="submit" className="btn-neon w-full px-6 py-3.5">
              Send message
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        <Logo />
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} SentinelShield. All rights reserved.
        </p>
        <ul className="flex items-center gap-3">
          {SOCIALS.map(({ href, label, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="btn-ghost-neon size-10"
              >
                <Icon className="size-4" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
