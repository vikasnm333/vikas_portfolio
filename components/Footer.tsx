import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30 px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-center text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js.
        </p>
        <div className="flex items-center justify-center gap-3 sm:justify-end">
          <a href="#top" className="text-cyan-300 transition hover:text-cyan-200">
            Top
          </a>
          <a href="#projects" className="text-cyan-300 transition hover:text-cyan-200">
            Projects
          </a>
          <a href="#contact" className="text-cyan-300 transition hover:text-cyan-200">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
