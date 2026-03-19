import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Database,
  Network,
  Sparkles,
  Workflow,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const capabilities = [
  {
    title: "AI Solutions",
    description:
      "Custom assistants, workflow intelligence, knowledge systems, and practical AI implementation for real business use.",
    icon: Bot,
  },
  {
    title: "Data Engineering",
    description:
      "Modern pipelines, transformation workflows, analytics-ready architecture, and scalable data foundations.",
    icon: Database,
  },
  {
    title: "Enterprise Integration",
    description:
      "Connected systems, automation layers, and architecture strategy for complex operational environments.",
    icon: Network,
  },
];

const highlights = [
  "AI strategy and implementation",
  "Data pipeline architecture",
  "Enterprise systems modernization",
  "Intelligent workflow automation",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.16),transparent_28%),linear-gradient(to_bottom,rgba(15,23,42,0.98),rgba(2,6,23,1))]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:70px_70px] opacity-[0.08]" />

        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-cyan-300">
              <Sparkles className="h-4 w-4" />
              AI • Data Engineering • Intelligent Systems
            </div>

            <h1 className="mt-8 text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
              Building the
              <span className="block bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                intelligent backbone
              </span>
              of modern business
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Zentryx Nexus helps organizations design and implement AI
              solutions, modernize data infrastructure, and build scalable
              systems that create real operational value.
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
                Start a Conversation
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
            <div className="w-full rounded-[2rem] border border-white/10 bg-white/[0.05] p-5 shadow-[0_0_80px_rgba(6,182,212,0.12)] backdrop-blur-xl">
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/80 p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm text-slate-400">Operational Focus</p>
                    <h3 className="mt-1 text-2xl font-semibold text-white">
                      Enterprise Intelligence
                    </h3>
                  </div>
                  <div className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                    Active
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-start gap-3">
                      <Bot className="mt-1 h-5 w-5 text-cyan-300" />
                      <div>
                        <p className="font-medium text-white">AI Capability Layer</p>
                        <p className="mt-1 text-sm leading-6 text-slate-400">
                          Intelligent assistants, automation logic, and
                          decision-support systems aligned to business workflows.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-start gap-3">
                      <Workflow className="mt-1 h-5 w-5 text-cyan-300" />
                      <div>
                        <p className="font-medium text-white">Workflow Modernization</p>
                        <p className="mt-1 text-sm leading-6 text-slate-400">
                          Architecture that reduces friction, connects systems,
                          and improves operational flow.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
                    <div className="flex items-start gap-3">
                      <ShieldCheck className="mt-1 h-5 w-5 text-cyan-200" />
                      <div>
                        <p className="font-medium text-white">Built for Scale</p>
                        <p className="mt-1 text-sm leading-6 text-cyan-100/90">
                          Based in Hillsboro, Oregon, supporting modern
                          organizations with scalable AI and data strategy.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
              Capabilities
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Focused on practical, modern technology outcomes
            </h2>
            <p className="mt-4 text-slate-400">
              We help organizations build the systems that support better
              decisions, cleaner data, and smarter operations.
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

      <section className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-500/10 p-8 md:p-12">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
                  Work with us
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                  Ready to modernize your AI and data strategy?
                </h2>
                <p className="mt-4 text-slate-300">
                  Zentryx Nexus supports organizations looking to implement AI,
                  improve data foundations, and build systems designed for
                  long-term scale.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Contact Zentryx Nexus
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}