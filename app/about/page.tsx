import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-10">
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
          About
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          A modern company focused on intelligent systems and scalable execution
        </h1>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
            <h2 className="text-2xl font-semibold text-white">Who We Are</h2>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Zentryx Nexus is an AI and data engineering company based in
              Hillsboro, Oregon. We focus on helping organizations adopt modern
              technology in ways that are practical, scalable, and aligned to
              real business needs.
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
            <h2 className="text-2xl font-semibold text-white">What We Believe</h2>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Technology should create clarity, improve execution, and build
              long-term capability. We believe the best systems combine strong
              architecture, operational awareness, and measurable outcomes.
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 md:col-span-2">
            <h2 className="text-2xl font-semibold text-white">Our Focus</h2>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              We operate at the intersection of AI implementation, data
              engineering, enterprise modernization, and software architecture.
              Our goal is to help organizations move from fragmented systems
              toward connected, intelligent platforms built for growth.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}