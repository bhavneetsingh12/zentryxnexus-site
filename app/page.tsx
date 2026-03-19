import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Database,
  LineChart,
  Network,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import TechBackground from "@/components/tech-background";
import WaitlistForm from "@/components/waitlist-form";

const capabilities = [
  {
    title: "AI Solutions",
    description:
      "Custom assistants, workflow intelligence, and practical AI implementation designed for real business value.",
    icon: Bot,
  },
  {
    title: "Data Engineering",
    description:
      "Scalable pipelines, analytics-ready architecture, and modern data foundations for growth.",
    icon: Database,
  },
  {
    title: "Enterprise Systems",
    description:
      "Architecture and modernization strategy for connected, intelligent, and resilient operations.",
    icon: Network,
  },
];

const highlights = [
  "AI implementation strategy",
  "Fintech product architecture",
  "Data pipelines and analytics",
  "Enterprise modernization consulting",
];

const pillars = [
  {
    title: "AI-Driven Systems",
    text: "We design intelligent systems that improve decisions, automate workflows, and create measurable operational value.",
    icon: Sparkles,
  },
  {
    title: "Modern Data Foundations",
    text: "From ingestion to insight, we build data flows and engineering patterns that support reliability and scale.",
    icon: Workflow,
  },
  {
    title: "Scalable Digital Products",
    text: "We help shape the next generation of software platforms, including financial technology products and connected experiences.",
    icon: LineChart,
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_28%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.15),transparent_24%),radial-gradient(circle_at_bottom_center,rgba(14,165,233,0.08),transparent_35%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.08]" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-cyan-300">
                <Sparkles className="h-4 w-4" />
                AI • Fintech • Data Engineering
              </div>

              <h1 className="mt-8 text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
                Building the
                <span className="block bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                  intelligent infrastructure
                </span>
                behind modern digital products
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Zentryx Nexus builds AI-powered platforms, modern data systems,
                and enterprise-grade technology solutions designed for scale,
                clarity, and real-world impact.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/contact"
                  className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
                >
                  Contact Us
                </Link>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-slate-300"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-full rounded-[2rem] border border-white/10 bg-white/[0.05] p-5 shadow-[0_0_80px_rgba(6,182,212,0.14)] backdrop-blur-xl">
                <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/80 p-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="text-sm text-slate-400">Platform View</p>
                      <h3 className="mt-1 text-2xl font-semibold text-white">
                        Intelligent Technology Stack
                      </h3>
                    </div>
                    <div className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                      Active Vision
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-start gap-3">
                        <Bot className="mt-1 h-5 w-5 text-cyan-300" />
                        <div>
                          <p className="font-medium text-white">
                            AI Capability Layer
                          </p>
                          <p className="mt-1 text-sm leading-6 text-slate-400">
                            Intelligent assistants, automation logic, and
                            business-aware systems that support operational
                            decision making.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-start gap-3">
                        <Database className="mt-1 h-5 w-5 text-cyan-300" />
                        <div>
                          <p className="font-medium text-white">
                            Data Engineering Core
                          </p>
                          <p className="mt-1 text-sm leading-6 text-slate-400">
                            Clean data movement, scalable architecture, and
                            analytics-ready systems designed to grow with the
                            business.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
                      <div className="flex items-start gap-3">
                        <ShieldCheck className="mt-1 h-5 w-5 text-cyan-200" />
                        <div>
                          <p className="font-medium text-white">
                            Fintech Product Direction
                          </p>
                          <p className="mt-1 text-sm leading-6 text-cyan-100/90">
                            Product initiatives such as LedgerMind are being
                            developed under the Zentryx Nexus innovation
                            ecosystem.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
              Core Capabilities
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Focused on practical, scalable technology outcomes
            </h2>
            <p className="mt-4 text-slate-400">
              We combine engineering thinking with product vision to help
              organizations modernize intelligently and build with confidence.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-500/10 p-8 md:p-12">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
                  Let’s Build
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                  Ready to shape the next generation of intelligent products?
                </h2>
                <p className="mt-4 text-slate-300">
                  Whether you are exploring AI adoption, modern data systems, or
                  future digital products, Zentryx Nexus is ready to help turn
                  vision into execution.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Start a Conversation
              </Link>
            </div>
          </div>
        </div>
      </section>

<section className="border-t border-white/10 bg-slate-900">
  <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 md:p-12">
      <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
        Product Preview
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
        LedgerMind is in active development
      </h2>
      <p className="mt-4 max-w-2xl text-slate-400">
        LedgerMind is a financial technology product being developed under the
        Zentryx Nexus ecosystem. Join the waitlist to hear when early access,
        product updates, and launch details become available.
      </p>

      <WaitlistForm />
    </div>
  </div>
</section>

      <Footer />
    </main>
  );
}