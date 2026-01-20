import Image from "next/image";
import Link from "next/link";

const demos = [
  {
    name: "QuickRead",
    summary: "A fast reader for clean, focused content.",
    status: "Live demo",
    href: "https://quickread.nervapp.it",
    cta: "Open demo",
    external: true,
  },
  {
    name: "Espo CRM (Demo)",
    summary: "A simple workspace for contacts, leads, and tasks.",
    status: "In preparation",
    href: "#contact",
    cta: "Request access",
    external: false,
  },
  {
    name: "FileFlow",
    summary: "Take PDF, DOCX, or JPG files and convert, merge, split, reorder, or export them.",
    status: "Concept demo",
    href: "#contact",
    cta: "Get updates",
    external: false,
  },
];

const steps = [
  {
    title: "Listen first",
    description: "We start by understanding your goals and the people you serve.",
  },
  {
    title: "Shape the plan",
    description: "We outline a path that keeps costs, time, and effort balanced.",
  },
  {
    title: "Build together",
    description: "We share progress early so you can guide the direction.",
  },
  {
    title: "Grow with you",
    description: "We keep refining as your needs evolve.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen gradient-wash">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 grid-fade opacity-70" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-6 py-10">
          <nav className="flex flex-wrap items-center justify-between gap-6">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/riskfreetech_logo.png"
                alt="Risk Free Technologies"
                width={48}
                height={48}
                className="rounded-full bg-white/80 p-1"
              />
              <div className="leading-tight">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Risk Free</p>
                <p className="text-lg font-semibold text-slate-900">Technologies</p>
              </div>
            </Link>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <a href="#vision" className="hover:text-slate-900 transition-colors">Vision</a>
              <a href="#demos" className="hover:text-slate-900 transition-colors">Demos</a>
              <a href="#approach" className="hover:text-slate-900 transition-colors">Approach</a>
              <a href="#contact" className="rounded-full border border-slate-300 px-4 py-2 text-slate-700 hover:border-slate-500 hover:text-slate-900 transition-colors">
                Let’s talk
              </a>
            </div>
          </nav>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div className="fade-up">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Digital foundations</p>
              <h1 className="font-display text-4xl md:text-6xl text-slate-900 mt-4 leading-tight">
                A calm, reliable base for your next big move.
              </h1>
              <p className="text-lg text-slate-600 mt-6 max-w-xl">
                We design and build simple, thoughtful tools that help you move faster without losing control.
                Clear processes, clean interfaces, and technology that stays out of the way.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#demos"
                  className="rounded-full bg-teal-700 px-6 py-3 text-white text-sm font-semibold shadow-lg shadow-teal-700/20 hover:bg-teal-800 transition-colors"
                >
                  Explore demos
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-slate-400 px-6 py-3 text-sm font-semibold text-slate-700 hover:border-slate-700 hover:text-slate-900 transition-colors"
                >
                  Start a conversation
                </a>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3 text-sm text-slate-600">
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
                  Fast to launch
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
                  Easy to use
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
                  Built to last
                </div>
              </div>
            </div>
            <div className="fade-up-delay">
              <div className="relative rounded-[28px] border border-slate-200 bg-white/80 p-6 shadow-2xl shadow-slate-900/10">
                <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-amber-200/70 blur-2xl" aria-hidden="true" />
                <div className="space-y-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Mission</p>
                    <p className="mt-3 text-lg text-slate-800">
                      Turn ideas into clear, usable products that help people work better.
                    </p>
                  </div>
                  <div className="h-px bg-slate-200" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Vision</p>
                    <p className="mt-3 text-lg text-slate-800">
                      A world where technology feels friendly, dependable, and human.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="vision" className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">What we stand for</p>
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mt-4">
              Simple experiences that earn trust.
            </h2>
          </div>
          <div className="space-y-6 text-slate-600 text-lg">
            <p>
              We focus on clarity. That means clean design, straightforward flows, and tools that feel familiar from day one.
            </p>
            <p>
              Our work is grounded in listening and honest feedback. We keep the process transparent so every step makes sense.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Human-first",
              text: "We build for people, not for buzzwords.",
            },
            {
              title: "Focused delivery",
              text: "We ship only what matters and make it feel great.",
            },
            {
              title: "Long-term care",
              text: "We stay close and improve what we deliver.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="demos" className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Demo space</p>
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mt-4">
              Proof through working products.
            </h2>
          </div>
          <p className="max-w-xl text-slate-600 text-lg">
            Here you can explore early versions of what we build. Each demo is a living example of our approach.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {demos.map((demo) => (
            <div key={demo.name} className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-slate-500">
                <span>{demo.status}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">{demo.name}</h3>
              <p className="mt-3 text-slate-600 flex-1">{demo.summary}</p>
              <a
                href={demo.href}
                target={demo.external ? "_blank" : undefined}
                rel={demo.external ? "noreferrer" : undefined}
                className="mt-6 inline-flex items-center justify-center rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-teal-700 hover:text-teal-700 transition-colors"
              >
                {demo.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="approach" className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] items-center">
          <div className="rounded-[32px] border border-slate-200 bg-white/90 p-8 shadow-xl shadow-slate-900/10">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">What we can build</p>
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mt-4">
              Tools that simplify the workday.
            </h2>
            <p className="mt-6 text-slate-600 text-lg">
              We help teams organize their work, connect their information, and turn ideas into practical results.
              No jargon, just clear solutions that make sense.
            </p>
            <div className="mt-8 grid gap-4 text-sm text-slate-600">
              <div className="rounded-2xl border border-slate-200 bg-emerald-50/70 px-4 py-3">
                Custom dashboards and simple workflows
              </div>
              <div className="rounded-2xl border border-slate-200 bg-amber-50/70 px-4 py-3">
                Clean interfaces that keep people aligned
              </div>
              <div className="rounded-2xl border border-slate-200 bg-sky-50/70 px-4 py-3">
                Helpful automation for everyday tasks
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">How we work</p>
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mt-4">
              A steady, shared process.
            </h2>
            <div className="mt-8 space-y-5">
              {steps.map((step, index) => (
                <div key={step.title} className="flex gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-sm font-semibold text-slate-700">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
                    <p className="text-slate-600 mt-2">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-6 pb-24">
        <div className="rounded-[36px] bg-slate-900 px-8 py-12 text-white shadow-2xl shadow-slate-900/20 md:px-14">
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-300">Ready to start</p>
              <h2 className="font-display text-3xl md:text-4xl mt-4">
                Tell us where you want to go.
              </h2>
              <p className="mt-4 text-slate-300 text-lg max-w-xl">
                We’re shaping the next version of Risk Free Technologies. If you have an idea, we’ll help you
                turn it into a clear plan and a working product.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <Link
                href="/login"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 text-center hover:bg-slate-100 transition-colors"
              >
                Client access
              </Link>
              <a
                href="mailto:hello@riskfreetech.it"
                className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white text-center hover:border-white transition-colors"
              >
                Send a message
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white/70">
        <div className="max-w-6xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-3 text-sm text-slate-600">
          <div>
            <p className="text-slate-900 font-semibold">Risk Free Technologies</p>
            <p className="mt-3">
              Building calm, dependable digital foundations for teams of every size.
            </p>
          </div>
          <div>
            <p className="text-slate-900 font-semibold">Explore</p>
            <div className="mt-3 flex flex-col gap-2">
              <a href="#vision" className="hover:text-slate-900">Vision</a>
              <a href="#demos" className="hover:text-slate-900">Demos</a>
              <a href="#approach" className="hover:text-slate-900">Approach</a>
            </div>
          </div>
          <div>
            <p className="text-slate-900 font-semibold">Get in touch</p>
            <p className="mt-3">hello@riskfreetech.it</p>
            <p className="mt-1">Based in Italy, working remotely worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
