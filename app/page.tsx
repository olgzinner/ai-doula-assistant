import type { ReactNode } from "react";

// ─── Icons ────────────────────────────────────────────────────────────────────

function IconClipboard() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full h-full"
    >
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M12 11h4M12 16h4M8 11h.01M8 16h.01" />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full h-full"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
    </svg>
  );
}

function IconCamera() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full h-full"
    >
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

function IconHeart() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full h-full"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function IconSparkle() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full h-full"
    >
      <path d="M12 2l2.09 6.26L20 10l-5.91 1.74L12 18l-2.09-6.26L4 10l5.91-1.74z" />
      <path d="M5 3v4M3 5h4M19 17v4M17 19h4" />
    </svg>
  );
}

function IconQuote() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-full h-full"
    >
      <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
    </svg>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const features = [
  {
    icon: <IconClipboard />,
    title: "Effortless Client Intake",
    description:
      "Automated questionnaires, consent forms, and birth preference guides — collected and organized before your first meeting.",
  },
  {
    icon: <IconCalendar />,
    title: "Intelligent Scheduling",
    description:
      "Smart booking flows, automated reminders, and session prep tailored to each client's unique journey.",
  },
  {
    icon: <IconCamera />,
    title: "Gallery & Session Notes",
    description:
      "Organize your shoots, curate galleries, and draft personalized session stories in seconds.",
  },
  {
    icon: <IconHeart />,
    title: "Ongoing Client Care",
    description:
      "Thoughtful post-birth check-ins, testimonial requests, and resource delivery — running quietly in the background.",
  },
];

const steps = [
  {
    number: "01",
    title: "Connect your workflow",
    description:
      "Link your calendar, intake forms, and client files in minutes. Lumina meets you where you already work.",
  },
  {
    number: "02",
    title: "Let AI handle the admin",
    description:
      "Automated intake, scheduling reminders, and follow-up messages run on their own — drafted in your voice.",
  },
  {
    number: "03",
    title: "Show up fully for clients",
    description:
      "With the logistics handled, you arrive to every birth and session present, prepared, and unhurried.",
  },
];

const testimonials = [
  {
    quote:
      "Lumina has transformed how I run my practice. I spend less time on admin and more time supporting my clients during the moments that matter most.",
    name: "Sarah M.",
    role: "Certified Birth Doula",
    location: "Portland, OR",
    initial: "S",
  },
  {
    quote:
      "As a maternity photographer, I was drowning in client emails. Now everything flows seamlessly — and my clients feel so cared for.",
    name: "Emma K.",
    role: "Maternity & Newborn Photographer",
    location: "Austin, TX",
    initial: "E",
  },
  {
    quote:
      "The AI drafts my birth plans, handles my follow-ups, and helps me craft gallery notes. It genuinely feels like having a thoughtful second me.",
    name: "Jade R.",
    role: "Postpartum Doula & Photographer",
    location: "Brooklyn, NY",
    initial: "J",
  },
];

// ─── Nav ──────────────────────────────────────────────────────────────────────

function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 border-b border-border">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-serif text-xl tracking-tight text-foreground">
          Lumina
        </span>

        <nav className="hidden md:flex items-center gap-8 text-sm text-secondary">
          <a
            href="#features"
            className="hover:text-foreground transition-colors"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="hover:text-foreground transition-colors"
          >
            How It Works
          </a>
          <a
            href="#testimonials"
            className="hover:text-foreground transition-colors"
          >
            Stories
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#"
            className="hidden sm:inline text-sm text-secondary hover:text-foreground transition-colors"
          >
            Sign in
          </a>
          <a
            href="#"
            className="bg-accent hover:bg-accent-deep text-white text-sm px-5 py-2 rounded-full transition-colors"
          >
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative bg-background overflow-hidden">
      {/* Decorative circles */}
      <div
        aria-hidden
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-accent-muted opacity-40 translate-x-1/3 -translate-y-1/3"
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent-muted opacity-20 -translate-x-1/3 translate-y-1/3"
      />

      <div className="relative max-w-5xl mx-auto px-6 py-28 md:py-40 text-center">
        <p className="text-xs tracking-[0.2em] uppercase text-accent font-medium mb-6">
          AI-Powered Practice Management
        </p>

        <h1 className="font-serif text-5xl md:text-[4.5rem] leading-[1.1] tracking-tight text-foreground mb-6 max-w-3xl mx-auto">
          Your Practice,{" "}
          <span className="italic text-accent">Beautifully</span> Supported
        </h1>

        <p className="text-lg md:text-xl text-secondary max-w-lg mx-auto mb-10 leading-relaxed">
          The intelligent assistant built for doulas and maternity
          photographers — so you can focus on what matters most.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#"
            className="bg-accent hover:bg-accent-deep text-white px-8 py-3.5 rounded-full text-sm font-medium transition-colors"
          >
            Start Free Trial
          </a>
          <a
            href="#"
            className="border border-border text-foreground px-8 py-3.5 rounded-full text-sm font-medium hover:bg-surface transition-colors"
          >
            Watch Demo
          </a>
        </div>

        <p className="mt-6 text-xs text-secondary">
          No credit card required &middot; 14-day free trial &middot; Cancel anytime
        </p>

        {/* App preview card */}
        <div className="mt-16 max-w-2xl mx-auto bg-surface rounded-2xl border border-border p-6 text-left">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2.5 h-2.5 rounded-full bg-border" />
            <div className="w-2.5 h-2.5 rounded-full bg-border" />
            <div className="w-2.5 h-2.5 rounded-full bg-border" />
          </div>
          <div className="space-y-3">
            <div className="flex gap-3 items-start">
              <div className="w-7 h-7 rounded-full bg-accent-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="w-3.5 h-3.5 text-accent">
                  <IconSparkle />
                </div>
              </div>
              <div className="bg-background rounded-xl rounded-tl-none px-4 py-3 text-sm text-foreground max-w-sm leading-relaxed">
                I&apos;ve drafted your intake form for Maya&apos;s upcoming
                birth. Shall I send it now or schedule it for tomorrow morning?
              </div>
            </div>
            <div className="flex gap-3 items-start justify-end">
              <div className="bg-accent-muted rounded-xl rounded-tr-none px-4 py-3 text-sm text-foreground max-w-sm leading-relaxed">
                Send it now, and add a warm personal note.
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="w-7 h-7 rounded-full bg-accent-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="w-3.5 h-3.5 text-accent">
                  <IconSparkle />
                </div>
              </div>
              <div className="bg-background rounded-xl rounded-tl-none px-4 py-3 text-sm text-foreground max-w-sm leading-relaxed">
                Done. Maya will receive her intake form with a personalized
                note. I&apos;ll remind you when she completes it.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────

function Features() {
  return (
    <section id="features" className="bg-surface py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.2em] uppercase text-accent font-medium mb-4">
            Features
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-tight">
            Built for the way you work
          </h2>
          <p className="mt-4 text-secondary max-w-md mx-auto leading-relaxed">
            Every feature is designed around the rhythms of birth work —
            intimate, personal, and deeply human.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-background rounded-2xl p-8 border border-border"
            >
              <div className="w-9 h-9 text-accent mb-5">{f.icon}</div>
              <h3 className="font-serif text-xl text-foreground mb-2">
                {f.title}
              </h3>
              <p className="text-secondary text-sm leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-background py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.2em] uppercase text-accent font-medium mb-4">
            How It Works
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-tight">
            Simple by design
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
          {steps.map((step, i) => (
            <div key={step.number} className="flex flex-col">
              <div className="flex items-center gap-4 mb-5">
                <span className="font-serif text-5xl text-border leading-none select-none">
                  {step.number}
                </span>
                {i < steps.length - 1 && (
                  <div className="hidden md:block flex-1 h-px bg-border mt-1" />
                )}
              </div>
              <h3 className="font-serif text-xl text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-secondary text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

function Testimonials() {
  return (
    <section id="testimonials" className="bg-surface py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.2em] uppercase text-accent font-medium mb-4">
            Stories
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-tight">
            From practitioners like you
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  quote,
  name,
  role,
  location,
  initial,
}: {
  quote: string;
  name: string;
  role: string;
  location: string;
  initial: string;
}) {
  return (
    <div className="bg-background rounded-2xl p-8 border border-border flex flex-col">
      <div className="w-6 h-6 text-accent-muted mb-4">
        <IconQuote />
      </div>
      <p className="text-foreground text-sm leading-relaxed flex-1">{quote}</p>
      <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border">
        <div className="w-9 h-9 rounded-full bg-accent-muted flex items-center justify-center flex-shrink-0">
          <span className="text-accent text-sm font-medium font-serif">
            {initial}
          </span>
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">{name}</p>
          <p className="text-xs text-secondary">
            {role} &middot; {location}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────

function CTASection() {
  return (
    <section className="relative bg-accent-muted overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="absolute top-0 right-0 w-80 h-80 rounded-full bg-accent opacity-10 translate-x-1/2 -translate-y-1/2"
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-accent opacity-10 -translate-x-1/2 translate-y-1/2"
      />

      <div className="relative max-w-2xl mx-auto px-6 text-center">
        <p className="text-xs tracking-[0.2em] uppercase text-accent font-medium mb-5">
          Get Started
        </p>
        <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-tight mb-4">
          Ready to reclaim your time?
        </h2>
        <p className="text-secondary text-lg leading-relaxed mb-8">
          Join hundreds of birth professionals who have simplified their
          practice with Lumina.
        </p>
        <a
          href="#"
          className="inline-block bg-accent hover:bg-accent-deep text-white px-10 py-4 rounded-full text-sm font-medium transition-colors"
        >
          Start Your Free Trial
        </a>
        <p className="mt-5 text-xs text-secondary">
          No credit card required &middot; 14-day free trial &middot; Cancel anytime
        </p>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-background border-t border-border py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-serif text-lg text-foreground tracking-tight">
          Lumina
        </span>
        <nav className="flex items-center gap-6 text-xs text-secondary">
          <a href="#" className="hover:text-foreground transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Contact
          </a>
        </nav>
        <p className="text-xs text-secondary">
          &copy; {new Date().getFullYear()} Lumina. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
