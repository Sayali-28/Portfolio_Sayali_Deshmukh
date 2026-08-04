import { useState } from "react";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { navigationLinks, profile } from "../data/portfolioData";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-10">
      <nav className="mx-auto max-w-7xl rounded-full border border-white/10 bg-slate-950/70 px-5 py-4 shadow-[0_24px_90px_rgba(5,10,20,0.4)] backdrop-blur-xl sm:px-7">
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-300/30 bg-amber-300/10 text-sm font-semibold text-amber-200">
              SD
            </span>
            <div className="min-w-0">
              <p className="truncate text-base font-semibold text-white sm:text-lg">
                {profile.name}
              </p>
              <p className="hidden text-xs uppercase tracking-[0.22em] text-slate-400 sm:block">
                
              </p>
            </div>
          </a>

          <ul className="hidden items-center gap-6 text-sm text-slate-200 lg:flex">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition hover:text-amber-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden rounded-full border border-amber-300/30 bg-amber-300 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-200 lg:inline-flex"
          >
            Let's Talk
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white transition hover:border-amber-300/40 hover:text-amber-200 lg:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <HiOutlineX className="text-2xl" />
            ) : (
              <HiOutlineMenuAlt3 className="text-2xl" />
            )}
          </button>
        </div>

        {isOpen ? (
          <div className="overflow-hidden lg:hidden">
            <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
              {navigationLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-2xl border border-white/6 bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition hover:border-amber-300/30 hover:text-amber-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </nav>
    </header>
  );
}

export default Navbar;
