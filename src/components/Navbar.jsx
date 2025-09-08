"use client";
import { useEffect, useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#certs", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close on Escape
  useEffect(() => {
    const listener = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  // Detect scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-white/10 backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-neutral-950/90 h-14 shadow-sm"
          : "bg-white/70 dark:bg-neutral-950/70 h-16"
      }`}
    >
      <div className="absolute inset-0 -z-10 animated-bg opacity-60" />

      <nav className="mx-auto max-w-6xl px-4 sm:px-6 md:px-6 h-full flex items-center justify-between">
        <a
          href="#"
          className="font-bold text-lg sm:text-xl gradient-text hover:opacity-90 transition"
        >
          Sagnik<span className="opacity-70">.dev</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l, i) => (
            <Motion.a
              key={l.href}
              href={l.href}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
              className="relative text-sm sm:text-base group"
            >
              <span className="relative z-10">{l.label}</span>
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-300 group-hover:w-full" />
            </Motion.a>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 sm:p-3 text-2xl sm:text-3xl"
          onClick={() => setOpen((s) => !s)}
          aria-label="Menu"
        >
          <Motion.span
            initial={false}
            animate={{ rotate: open ? 90 : 0, scale: open ? 1.08 : 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {open ? "✕" : "☰"}
          </Motion.span>
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <Motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden px-4 sm:px-6 pb-4 space-y-3 overflow-hidden"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-base sm:text-sm border-b border-white/5 hover:text-pink-500 transition"
              >
                {l.label}
              </a>
            ))}
            <ThemeToggle />
          </Motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
