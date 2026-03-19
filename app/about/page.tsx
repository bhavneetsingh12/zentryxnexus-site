import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import TechBackground from "@/components/tech-background";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="relative overflow-hidden">
        <TechBackground />
        <div className="relative mx-auto max-w-5xl px-6 py-20 lg:px-10">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">About</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Built at the intersection of AI, data, and digital product vision
          </h1>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
              <h2 className="text-2xl font-semibold text-white">Who We Are</h2>
              <p className="mt-4 text-sm leading-7 text-slate-400">
                Zentryx Nexus is an AI and data engineering company based in
                Hillsboro, Oregon. We focus on helping organizations adopt modern
                technology in practical, scalable ways.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
              <h2 className="text-2xl font-semibold text-white">What We Believe</h2>
              <p className="mt-4 text-sm leading-7 text-slate-400">
                Technology should improve execution, reduce friction, and create
                long-term capability. The strongest systems combine sound
                architecture, business clarity, and measurable outcomes.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-cyan-400/20 bg-cyan-400/10 p-6 md:col-span-2">
              <h2 className="text-2xl font-semibold text-white">Founding Vision</h2>
              <p className="mt-4 text-sm leading-7 text-slate-200">
                Zentryx Nexus was created to build intelligent platforms and
                practical digital products that bridge AI innovation, financial
                technology, enterprise modernization, and data-driven execution.
                The long-term vision includes both consulting-led transformation
                work and product ecosystems such as LedgerMind.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}