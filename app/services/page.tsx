import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import TechBackground from "@/components/tech-background";
import { Bot, Database, Network, Workflow, LineChart, Layers } from "lucide-react";

const services = [
  {
    title: "AI Solutions",
    description:
      "Custom assistants, workflow intelligence, knowledge systems, and applied AI for real business operations.",
    icon: Bot,
  },
  {
    title: "Data Engineering",
    description:
      "Pipelines, data modeling, transformation workflows, and analytics-ready infrastructure.",
    icon: Database,
  },
  {
    title: "Enterprise Modernization",
    description:
      "Technology planning and execution support for organizations improving legacy systems and processes.",
    icon: Layers,
  },
  {
    title: "Systems Integration",
    description:
      "Connected platforms, cleaner data movement, and better operational visibility across tools and systems.",
    icon: Network,
  },
  {
    title: "Product Architecture",
    description:
      "Scalable technical foundations for web applications, fintech tools, and future digital products.",
    icon: LineChart,
  },
  {
    title: "Automation Strategy",
    description:
      "Workflow redesign and automation planning to reduce manual effort and improve throughput.",
    icon: Workflow,
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="relative overflow-hidden">
        <TechBackground />
        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
              Services
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Premium technical services for intelligent, modern organizations
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-400">
              Zentryx Nexus delivers focused services across AI, data engineering,
              fintech architecture, and enterprise systems modernization.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-xl font-semibold text-white">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 rounded-[2rem] border border-cyan-400/20 bg-cyan-400/10 p-8">
            <h3 className="text-2xl font-semibold">Engagements can be tailored</h3>
            <p className="mt-3 max-w-2xl text-slate-300">
              We can support strategy, architecture, implementation planning,
              and product direction depending on your goals and current maturity.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}