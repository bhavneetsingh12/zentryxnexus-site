import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
            Contact
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Let’s talk about your AI, data, or product goals
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            Reach out to discuss consulting opportunities, intelligent systems,
            data engineering work, or future collaboration.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-8">
            <h2 className="text-2xl font-semibold text-white">
              Send a message
            </h2>

            <form
              className="mt-8 space-y-5"
              action="mailto:info@zentryxnexus.com"
              method="post"
              encType="text/plain"
            >
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400/40"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400/40"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Company
                </label>
                <input
                  type="text"
                  name="company"
                  placeholder="Company name"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400/40"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={6}
                  placeholder="Tell us about your project, goals, or questions."
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400/40"
                />
              </div>

              <button
                type="submit"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Send Inquiry
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-8">
              <h2 className="text-2xl font-semibold text-white">
                Contact Details
              </h2>
              <div className="mt-6 space-y-4 text-sm text-slate-300">
                <p>
                  <span className="font-semibold text-white">Email:</span>{" "}
                  <a
                    href="mailto:info@zentryxnexus.com"
                    className="text-cyan-300 hover:text-cyan-200"
                  >
                    info@zentryxnexus.com
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-white">Location:</span>{" "}
                  Hillsboro, Oregon
                </p>
                <p>
                  <span className="font-semibold text-white">Focus:</span> AI,
                  fintech platforms, data engineering, enterprise technology
                </p>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-cyan-400/20 bg-cyan-400/10 p-8">
              <h3 className="text-xl font-semibold text-white">
                What we can help with
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-200">
                <li>• AI product and platform strategy</li>
                <li>• Data engineering and analytics architecture</li>
                <li>• Fintech application design and roadmap</li>
                <li>• Enterprise systems modernization</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}