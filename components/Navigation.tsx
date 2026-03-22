"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Treatments", href: "#treatments" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[9980] transition-all duration-500 ${
          scrolled ? "nav-glass" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-8 md:px-12 flex items-center justify-between h-[72px]">
          {/* Wordmark */}
          <a
            href="#"
            className="font-playfair italic text-[22px] text-[--charcoal] tracking-wide z-10"
            style={{ color: "var(--charcoal)" }}
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          >
            Lumière
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="label-rose hover:opacity-60 transition-opacity duration-200"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => handleNavClick("#contact")}
              className="btn-rose-outline text-[11px] px-5 py-2.5 rounded-full"
              style={{ borderRadius: "999px" }}
            >
              Book Now
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden z-10 flex flex-col gap-[5px] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span
              className="block w-6 h-[1px] bg-[--charcoal] transition-all duration-300"
              style={{
                background: "var(--charcoal)",
                transform: mobileOpen ? "rotate(45deg) translateY(6px)" : "none",
              }}
            />
            <span
              className="block w-6 h-[1px] transition-all duration-300"
              style={{
                background: "var(--charcoal)",
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-[1px] transition-all duration-300"
              style={{
                background: "var(--charcoal)",
                transform: mobileOpen ? "rotate(-45deg) translateY(-6px)" : "none",
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay Menu */}
      <div className={`mobile-nav-overlay ${mobileOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
            className="font-playfair italic text-[40px] text-[--off-white] opacity-90 hover:opacity-100 transition-opacity"
            style={{ color: "var(--off-white)" }}
          >
            {link.label}
          </a>
        ))}
        <button
          onClick={() => { setMobileOpen(false); handleNavClick("#contact"); }}
          className="btn-rose-filled mt-4 px-10 py-4"
        >
          Book Now
        </button>
      </div>
    </>
  );
}
