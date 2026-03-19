import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const services = [
  {
    title: "AI Solutions",
    description:
      "Design and implementation of AI assistants, knowledge systems, intelligent automation, and practical use cases that support real operations.",
  },
  {
    title: "Data Engineering",
    description:
      "Modern data architecture, pipeline design, transformation workflows, analytics foundations, and scalable engineering strategy.",
  },
  {
    title: "Enterprise Modernization",
    description:
      "Technology planning and execution support for organizations modernizing legacy workflows, systems, and operational processes.",
  },
  {
    title: "Systems Integration",
    description:
      "Connected platforms, clean data movement, and system-level design to improve visibility and reduce operational friction.",
  },
  {
    title: "Software Architecture",
    description:
      "Scalable web and platform architecture for internal tools, business applications, and future-facing digital products.",
  },
  {
    title: "Automation Strategy",
    description:
      "Workflow redesign and automation planning to reduce manual effort and unlock more intelligent operations.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
            Services
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            AI and data engineering services for modern organizations
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            Zentryx Nexus provides focused technical services that help
            businesses build intelligent systems, modernize data foundations,
            and improve enterprise operations.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6"
            >
              <h2 className="text-xl font-semibold text-white">
                {service.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-400">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}