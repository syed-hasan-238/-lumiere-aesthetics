"use client";

import { useEffect, useRef, Suspense, lazy } from "react";
import { gsap } from "gsap";

const Spline = lazy(() => import("@splinetool/react-spline"));

export default function HeroSection() {
  const labelRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 2.2 });

    if (labelRef.current) {
      tl.fromTo(
        labelRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }
      );
    }

    if (h1Ref.current) {
      const words = h1Ref.current.querySelectorAll(".word");
      tl.fromTo(
        words,
        { clipPath: "inset(0 0 100% 0)", y: 30, opacity: 0 },
        {
          clipPath: "inset(0 0 0% 0)",
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
        },
        "-=0.3"
      );
    }

    if (subtextRef.current) {
      tl.fromTo(
        subtextRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        "-=0.2"
      );
    }

    if (ctaRef.current) {
      tl.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        "-=0.2"
      );
    }
  }, []);

  const h1Text = "Skin that speaks before you do.";
  const words = h1Text.split(" ").map((word, i) => (
    <span key={i} className="word inline-block mr-[0.25em]">
      {word}
    </span>
  ));

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden marble-texture"
      style={{ background: "var(--off-white)" }}
    >
      {/* Ambient glow */}
      <div className="ambient-glow-bl" />

      <div className="max-w-[1400px] mx-auto px-8 md:px-12 w-full pt-20">
        <div className="grid md:grid-cols-[60%_40%] gap-8 md:gap-0 items-center min-h-screen py-20">

          {/* Left Content */}
          <div className="flex flex-col justify-center gap-7 z-10">
            <div ref={labelRef} className="opacity-0">
              <span className="label-rose">Mayfair, London · Est. 2019</span>
            </div>

            <h1
              ref={h1Ref}
              className="hero-h1"
            >
              {words}
            </h1>

            <p
              ref={subtextRef}
              className="opacity-0 font-inter font-light text-lg max-w-[420px] leading-relaxed"
              style={{ color: "rgba(28,28,30,0.7)" }}
            >
              Precision aesthetics for the quietly confident.
            </p>

            <div ref={ctaRef} className="opacity-0 flex flex-wrap items-center gap-6 pt-2">
              <button
                className="btn-rose-outline"
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Book a Consultation
              </button>
              <a
                href="#treatments"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#treatments")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-inter font-light text-sm underline underline-offset-4 transition-opacity hover:opacity-60"
                style={{ color: "var(--charcoal)" }}
              >
                Explore Treatments →
              </a>
            </div>
          </div>

          {/* Right — Spline Orb */}
          <div className="relative flex items-center justify-center h-[500px] md:h-full">
            {/* Rose glow behind orb */}
            <div
              className="absolute inset-0 z-0"
              style={{
                background: "radial-gradient(ellipse at center, rgba(201,149,108,0.18) 0%, transparent 65%)",
              }}
            />
            <div className="relative z-10 w-full h-full" style={{ pointerEvents: "none" }}>
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center">
                    <div
                      className="w-24 h-24 rounded-full"
                      style={{
                        border: "1px solid rgba(201,149,108,0.4)",
                        animation: "pulse 2s ease-in-out infinite",
                        boxShadow: "0 0 40px rgba(201,149,108,0.2)",
                      }}
                    />
                  </div>
                }
              >
                <Spline
                  scene="https://prod.spline.design/glassorb-V6GIRJIbIkHcAUTWVypDLsii/scene.splinecode"
                  style={{ width: "100%", height: "100%" }}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
        style={{ animation: "float 3s ease-in-out infinite" }}
      >
        <span className="label-rose text-[9px]">Scroll</span>
        <div className="w-[1px] h-10" style={{ background: "var(--rose-gold)" }} />
      </div>
    </section>
  );
}
