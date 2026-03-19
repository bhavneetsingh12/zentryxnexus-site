import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
            Contact
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Let’s talk about your AI and data initiatives
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            Reach out to discuss consulting opportunities, intelligent systems,
            data engineering work, or future product collaboration.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
            <h2 className="text-2xl font-semibold text-white">Contact Details</h2>
            <div className="mt-6 space-y-4 text-sm text-slate-300">
              <p>
                <span className="font-semibold text-white">Email:</span>{" "}
                hello@zentryxnexus.com
              </p>
              <p>
                <span className="font-semibold text-white">Location:</span>{" "}
                Hillsboro, Oregon
              </p>
              <p>
                <span className="font-semibold text-white">Focus:</span> AI,
                data engineering, enterprise technology consulting
              </p>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-cyan-400/20 bg-cyan-400/10 p-6">
            <h2 className="text-2xl font-semibold text-white">
              Start the conversation
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-200">
              This can later be upgraded with a live contact form, calendaring,
              CRM workflow, email capture, app pages, and product landing
              sections.
            </p>
            <a
              href="mailto:hello@zentryxnexus.com"
              className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}