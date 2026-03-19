import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-4 lg:px-10">
        <div>
          <h3 className="text-lg font-semibold text-white">Zentryx Nexus</h3>
          <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
            Building AI-driven financial technology platforms, intelligent
            automation solutions, and modern data systems for the future.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Navigation
          </h4>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
            <Link href="/services" className="hover:text-white transition">
              Services
            </Link>
            <Link href="/about" className="hover:text-white transition">
              About
            </Link>
            <Link href="/contact" className="hover:text-white transition">
              Contact
            </Link>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Focus
          </h4>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            <p>AI Product Development</p>
            <p>Fintech App Architecture</p>
            <p>Data Engineering & Analytics</p>
            <p>Enterprise Technology Consulting</p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Contact
          </h4>
          <p className="mt-4 text-sm text-slate-400">Hillsboro, Oregon</p>
          <p className="mt-2 text-sm text-slate-400">
            <a
              href="mailto:info@zentryxnexus.com"
              className="hover:text-cyan-300 transition"
            >
              info@zentryxnexus.com
            </a>
          </p>
          <p className="mt-4 text-xs text-slate-500">
            LedgerMind and additional digital products will be announced soon.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Zentryx Nexus LLC. All rights reserved.
      </div>
    </footer>
  );
}