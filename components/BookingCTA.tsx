"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BookingCTA() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    gsap.fromTo(
      contentRef.current,
      { scale: 0.95, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section
      className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
      style={{ background: "var(--charcoal)" }}
    >
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        style={{ filter: "saturate(0.6)" }}
      >
        <source
          src="https://videos.pexels.com/video-files/5938514/5938514-uhd_2560_1440_25fps.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{ background: "rgba(28,28,30,0.78)" }}
      />

      {/* Extra grain on this section */}
      <div
        className="absolute inset-0 z-20 pointer-events-none opacity-[0.055]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      {/* Ambient glow */}
      <div className="ambient-glow-center z-20" />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-30 text-center px-8 max-w-[800px] mx-auto"
      >
        <h2
          className="font-playfair italic font-normal leading-tight mb-6"
          style={{
            fontSize: "clamp(48px, 8vw, 96px)",
            color: "var(--off-white)",
          }}
        >
          Ready to begin?
        </h2>

        <p
          className="font-inter font-light text-[16px] mb-12"
          style={{ color: "rgba(245,240,235,0.55)" }}
        >
          Private consultations available Monday–Saturday, 10am–7pm
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            className="btn-white-filled w-full sm:w-auto"
            onClick={() =>
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Book a Consultation
          </button>
          <a href="tel:+442079460312" className="btn-white-outline w-full sm:w-auto text-center">
            Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
