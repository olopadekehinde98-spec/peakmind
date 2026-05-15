import Link from "next/link";

const differentiators = [
  {
    icon: "⚡",
    title: "Built for high-output minds",
    body: "Our therapists understand 18-hour days, funding stress, audience pressure, and the identity spiral that comes with building something from nothing.",
  },
  {
    icon: "🎯",
    title: "No fluffy wellness speak",
    body: "Direct, evidence-based approaches adapted for people who hate vague advice. CBT, ACT, and founder-specific frameworks that actually move the needle.",
  },
  {
    icon: "🔒",
    title: "Ruthlessly private",
    body: "Zero social sharing features. No one in your network will ever know. Discretion is built into every part of the platform.",
  },
  {
    icon: "🌐",
    title: "Async-first options",
    body: "Can't commit to a weekly Tuesday slot? Text-based sessions and flexible scheduling respect the chaos of a non-linear schedule.",
  },
];

const steps = [
  {
    num: "01",
    title: "Take the 3-minute intake",
    body: "Tell us about your work, your stress patterns, and what hasn't worked before. No generic questionnaires.",
  },
  {
    num: "02",
    title: "Get your matched therapists",
    body: "We surface therapists who specialize in entrepreneur and creator psychology — not just general practice.",
  },
  {
    num: "03",
    title: "Book your first session free",
    body: "A 30-minute intro session, no commitment. Figure out if it's a fit before you invest.",
  },
];

const testimonials = [
  {
    quote:
      "I tried three therapists before PeakMind. They kept wanting to talk about my childhood when I needed someone who understood board dynamics and a $4M round falling through.",
    name: "Marcus T.",
    role: "Founder, Series A SaaS",
  },
  {
    quote:
      "As a creator with 800K followers I can't exactly post about my burnout. PeakMind gets the performance pressure in a way no one else has.",
    name: "Zara K.",
    role: "Content Creator",
  },
  {
    quote:
      "The community is the hidden gem. Talking to other founders who are going through similar stuff, without the startup Twitter performance — that's rare.",
    name: "David L.",
    role: "3x Founder",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f59e0b08] via-transparent to-[#8b5cf608] pointer-events-none" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#f59e0b06] rounded-full blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#f59e0b33] bg-[#f59e0b08] px-4 py-1.5 text-xs text-[#f59e0b] mb-8">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f59e0b] animate-pulse" />
            Built for founders, creators & operators
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
            Mental health support that{" "}
            <span className="text-[#f59e0b]">actually fits</span>{" "}
            how you operate
          </h1>

          <p className="text-lg text-[#a1a1aa] max-w-2xl mx-auto mb-10 leading-relaxed">
            You've built something real. You operate at a different level. Traditional therapy wasn't
            designed for you — PeakMind was.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/onboarding"
              className="rounded-xl bg-[#f59e0b] px-8 py-3.5 text-base font-semibold text-black transition-all hover:bg-[#fbbf24] hover:shadow-[0_0_30px_#f59e0b33]"
            >
              Get Matched Free →
            </Link>
            <Link
              href="/therapists"
              className="rounded-xl border border-[#27272a] bg-[#18181b] px-8 py-3.5 text-base font-semibold text-[#fafafa] transition-colors hover:border-[#3f3f46]"
            >
              Browse Therapists
            </Link>
          </div>

          <p className="mt-5 text-xs text-[#52525b]">
            No credit card · First session free · Cancel anytime
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-[#27272a] bg-[#18181b]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { val: "2,400+", label: "Founders supported" },
              { val: "98%", label: "Would recommend" },
              { val: "48 hrs", label: "Avg. time to first session" },
              { val: "120+", label: "Vetted therapists" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-[#f59e0b]">{s.val}</p>
                <p className="text-xs text-[#71717a] mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why different */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#f59e0b] mb-3">
            Why PeakMind
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Not your average therapy platform
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {differentiators.map((d) => (
            <div
              key={d.title}
              className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6 hover:border-[#f59e0b33] transition-colors"
            >
              <span className="text-2xl mb-4 block">{d.icon}</span>
              <h3 className="text-lg font-semibold mb-2">{d.title}</h3>
              <p className="text-sm text-[#a1a1aa] leading-relaxed">{d.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-t border-[#27272a] bg-[#18181b]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#f59e0b] mb-3">
              Process
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">
              From zero to matched in 48 hours
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="relative">
                <span className="text-5xl font-black text-[#f59e0b14]">{s.num}</span>
                <h3 className="text-lg font-semibold mt-2 mb-2">{s.title}</h3>
                <p className="text-sm text-[#a1a1aa] leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-xl bg-[#f59e0b] px-8 py-3.5 text-base font-semibold text-black transition-all hover:bg-[#fbbf24]"
            >
              Start your intake →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#f59e0b] mb-3">
            Stories
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">From people like you</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6 flex flex-col justify-between"
            >
              <p className="text-sm text-[#d4d4d8] leading-relaxed italic">"{t.quote}"</p>
              <div className="mt-6">
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-[#71717a]">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#27272a] bg-gradient-to-b from-[#18181b] to-[#0d0d0f]">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            You wouldn't let a tire fire burn your company.
          </h2>
          <p className="text-[#a1a1aa] mb-8">
            Don't let burnout burn you. Get matched with a therapist who actually speaks your language.
          </p>
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 rounded-xl bg-[#f59e0b] px-10 py-4 text-base font-semibold text-black transition-all hover:bg-[#fbbf24] hover:shadow-[0_0_40px_#f59e0b44]"
          >
            Get Matched Free →
          </Link>
        </div>
      </section>
    </>
  );
}
