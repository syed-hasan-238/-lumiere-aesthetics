"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "Consultation",
    desc: "A private 30-minute skin analysis with Dr. Voss. No pressure, no obligation.",
  },
  {
    num: "02",
    title: "Bespoke Plan",
    desc: "Your treatment plan is crafted entirely around your skin's unique needs.",
  },
  {
    num: "03",
    title: "Treatment",
    desc: "Delivered with precision in our discreet Mayfair clinic.",
  },
  {
    num: "04",
    title: "Aftercare",
    desc: "Ongoing support and follow-up to protect your results.",
  },
];

export default function ProcessSection() {
  const stepsRef = useRef<HTMLDivElement[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    stepsRef.current.forEach((step, i) => {
      gsap.fromTo(
        step,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          delay: i * 0.12,
          scrollTrigger: {
            trigger: step,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    if (lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: "left" },
        {
          scaleX: 1,
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: lineRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="process"
      className="section-pad relative overflow-hidden"
      style={{ background: "var(--charcoal)" }}
    >
      <div className="max-w-[1400px] mx-auto px-8 md:px-12">
        {/* Header */}
        <div className="mb-16">
          <span className="label-rose block mb-4">How It Works</span>
          <h2
            className="font-playfair font-normal text-[clamp(32px,4vw,56px)] leading-tight"
            style={{ color: "var(--off-white)" }}
          >
            Your journey to luminous skin.
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6">
          {/* Connector line */}
          <div
            ref={lineRef}
            className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-[1px]"
            style={{ background: "rgba(201,149,108,0.25)" }}
          />

          {steps.map((step, i) => (
            <div
              key={step.num}
              ref={(el) => { if (el) stepsRef.current[i] = el; }}
              className="relative pt-4"
            >
              {/* Background number */}
              <span className="step-bg-number">{step.num}</span>

              {/* Dot on line */}
              <div
                className="hidden md:block w-3 h-3 rounded-full mb-12 relative z-10"
                style={{
                  background: "var(--rose-gold)",
                  boxShadow: "0 0 12px rgba(201,149,108,0.5)",
                }}
              />

              <h3
                className="font-inter font-medium text-[18px] mb-3 relative z-10"
                style={{ color: "var(--off-white)" }}
              >
                {step.title}
              </h3>
              <p
                className="font-inter font-light text-[14px] leading-relaxed relative z-10"
                style={{ color: "rgba(245,240,235,0.55)" }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
