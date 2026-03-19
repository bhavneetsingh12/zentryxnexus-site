import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-3 lg:px-10">
        <div>
          <h3 className="text-lg font-semibold text-white">Zentryx Nexus</h3>
          <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
            AI and data engineering solutions for organizations ready to build
            modern, intelligent, and scalable systems.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Navigation
          </h4>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <Link href="/services" className="hover:text-white">
              Services
            </Link>
            <Link href="/about" className="hover:text-white">
              About
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Location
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
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Zentryx Nexus. All rights reserved.
      </div>
    </footer>
  );
}