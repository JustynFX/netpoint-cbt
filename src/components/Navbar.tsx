"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

interface NavbarProps {
  onOpenEnquiry: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Documents Checklist", href: "#checklist" },
  { label: "Hours & Location", href: "#location" },
];

export function Navbar({ onOpenEnquiry, theme, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const bookingButton = (
    <button
      type="button"
      onClick={onOpenEnquiry}
      className="visit-book-cta magnetic-button inline-flex items-center justify-center gap-2 rounded-full bg-[#0F5132] px-5 py-3 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#0A3D25] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2 cursor-pointer"
    >
      Enquire
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );

  return (
    <header className="site-nav sticky top-0 z-40 -mb-[4.5rem] border-0 bg-transparent shadow-none backdrop-blur-none">
      <div className="mx-auto grid min-h-[4.5rem] max-w-[90rem] grid-cols-[1fr_auto] items-center px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        <a
          href="#top"
          className="flex items-center gap-2.5 justify-self-start rounded-lg text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
        >
          <Image src="/netpoint-logo.png" alt="NetPoint CBT" width={1536} height={1024} priority className="h-[4.25rem] w-[6.375rem] object-contain" />
          <span className="leading-tight">
            <span className="block text-[9px] font-medium tracking-wide text-slate-500 sm:text-[10px]">
              CYBER CAFÉ · UGBOWO
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 justify-self-center lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold tracking-wide text-slate-600 transition-colors hover:text-slate-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 justify-self-end sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            className="theme-toggle inline-flex h-10 items-center justify-center gap-2 rounded-full border px-3 text-xs font-semibold transition-colors hover:bg-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-current cursor-pointer"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            aria-pressed={theme === "dark"}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <Moon className="theme-toggle-icon h-4 w-4" aria-hidden="true" /> : <Sun className="theme-toggle-icon h-4 w-4" aria-hidden="true" />}
            <span className="hidden sm:inline">{theme === "light" ? "Dark" : "Light"}</span>
          </button>
          <span className="hidden sm:inline-flex">{bookingButton}</span>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E0D8] text-slate-700 transition-colors hover:bg-black/5 lg:hidden cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="site-nav-drawer border-t border-[#E5E0D8] bg-[#F7F5F0] px-4 py-4 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-black/5 hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 sm:hidden">{bookingButton}</div>
          </nav>
        </div>
      )}
    </header>
  );
}
