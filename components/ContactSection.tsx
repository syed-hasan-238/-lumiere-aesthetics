"use client";

import { Suspense, lazy, useState } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

const treatments = [
  "Hydra Luminance Facial",
  "Precision Lip Architecture",
  "Dermal Renewal Peel",
  "Sculpt & Contour",
  "Bespoke Anti-Ageing",
  "LED Skin Therapy",
];

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    treatment: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: "", email: "", treatment: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden"
      style={{ background: "var(--charcoal)" }}
    >
      <div className="max-w-[1400px] mx-auto px-8 md:px-12">
        <div className="grid md:grid-cols-2 gap-0 min-h-[700px]">

          {/* Left — Spline Robot */}
          <div className="relative flex items-center justify-center py-20 md:py-0">
            {/* Glow behind robot */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at center, rgba(201,149,108,0.12) 0%, transparent 65%)",
              }}
            />
            <div className="relative w-full h-[500px] md:h-full">
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center">
                    <div
                      className="w-20 h-20 rounded-full float-anim"
                      style={{
                        border: "1px solid rgba(201,149,108,0.4)",
                        boxShadow: "0 0 30px rgba(201,149,108,0.15)",
                      }}
                    />
                  </div>
                }
              >
                <Spline
                  scene="https://prod.spline.design/genkubgreetingrobot-ahkGsPBT5BWyvWKVG2Gh0vfj/scene.splinecode"
                  style={{ width: "100%", height: "100%" }}
                />
              </Suspense>
            </div>
          </div>

          {/* Right — Form */}
          <div className="py-20 md:py-24 md:pl-16 flex flex-col justify-center">
            <span className="label-rose block mb-5">Get In Touch</span>

            <h2
              className="font-playfair font-normal text-[clamp(28px,3.5vw,48px)] leading-tight mb-10"
              style={{ color: "var(--off-white)" }}
            >
              Begin your
              <br />
              Lumière journey.
            </h2>

            {/* Contact Details */}
            <div className="flex flex-col gap-3 mb-10">
              {[
                { icon: "📍", text: "14 Mount Street, Mayfair, London W1K 3NX" },
                { icon: "📞", text: "+44 20 7946 0312" },
                { icon: "✉️", text: "hello@lumiereästhetics.co.uk" },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <span className="text-sm mt-0.5">{item.icon}</span>
                  <span
                    className="font-inter font-light text-[13px] leading-relaxed"
                    style={{ color: "rgba(245,240,235,0.6)" }}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="divider-rose mb-10" />

            {/* Form */}
            {submitted ? (
              <div
                className="py-8 text-center"
                style={{ border: "1px solid rgba(201,149,108,0.3)" }}
              >
                <p
                  className="font-playfair italic text-[20px] mb-2"
                  style={{ color: "var(--rose-gold)" }}
                >
                  Thank you.
                </p>
                <p
                  className="font-inter font-light text-[13px]"
                  style={{ color: "rgba(245,240,235,0.5)" }}
                >
                  We&apos;ll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="lumiere-input"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="lumiere-input"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                />
                <select
                  className="lumiere-input"
                  value={formState.treatment}
                  onChange={(e) => setFormState({ ...formState, treatment: e.target.value })}
                  required
                >
                  <option value="">Treatment Interest</option>
                  {treatments.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <textarea
                  placeholder="Your message"
                  rows={4}
                  className="lumiere-input resize-none"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
                <button type="submit" className="btn-rose-filled mt-2">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Google Maps — Full Width */}
      <div className="relative w-full h-[320px] mt-0">
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{ background: "rgba(28,28,30,0.25)" }}
        />
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.0!2d-0.1505!3d51.5115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760526c716de79%3A0x2ca76e10be05ffb2!2s14%20Mount%20St%2C%20London%20W1K%203NX!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
          width="100%"
          height="100%"
          style={{
            border: 0,
            filter: "grayscale(100%) brightness(0.6) contrast(1.1)",
          }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Lumière Aesthetics Location"
        />
      </div>
    </section>
  );
}
