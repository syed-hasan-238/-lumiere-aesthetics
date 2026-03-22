"use client";

import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";

const pairs = [
  {
    before: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&h=800&fit=crop&auto=format&sat=-30",
    after: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=800&fit=crop&auto=format",
  },
  {
    before: "https://images.unsplash.com/photo-1509460913899-515f1df34fea?w=600&h=800&fit=crop&auto=format&sat=-30",
    after: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&h=800&fit=crop&auto=format",
  },
  {
    before: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&h=800&fit=crop&auto=format&sat=-30",
    after: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&h=800&fit=crop&auto=format",
  },
];

const CustomHandle = () => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "44px",
      height: "44px",
      borderRadius: "50%",
      background: "var(--rose-gold)",
      boxShadow: "0 0 20px rgba(201,149,108,0.5)",
      border: "2px solid rgba(255,255,255,0.3)",
    }}
  >
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 8H14M2 8L5 5M2 8L5 11M14 8L11 5M14 8L11 11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
);

export default function BeforeAfterSection() {
  return (
    <section
      id="results"
      className="section-pad marble-texture relative overflow-hidden"
      style={{ background: "var(--charcoal)" }}
    >
      <div className="max-w-[1400px] mx-auto px-8 md:px-12">
        {/* Header */}
        <div className="mb-14">
          <span className="label-rose block mb-4">Results</span>
          <h2
            className="font-playfair font-normal text-[clamp(32px,4vw,56px)] leading-tight"
            style={{ color: "var(--off-white)" }}
          >
            The Lumière difference.
          </h2>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pairs.map((pair, i) => (
            <div key={i} className="relative ba-slider-container rounded-sm overflow-hidden">
              {/* Labels */}
              <div className="absolute top-4 left-4 z-10">
                <span className="label-rose bg-black/30 px-2 py-1 backdrop-blur-sm">Before</span>
              </div>
              <div className="absolute top-4 right-4 z-10">
                <span className="label-rose bg-black/30 px-2 py-1 backdrop-blur-sm">After</span>
              </div>

              <ReactCompareSlider
                handle={<CustomHandle />}
                itemOne={
                  <ReactCompareSliderImage
                    src={pair.before}
                    alt="Before treatment"
                    style={{ filter: "saturate(0.7) brightness(0.9)" }}
                  />
                }
                itemTwo={
                  <ReactCompareSliderImage
                    src={pair.after}
                    alt="After treatment"
                    style={{ filter: "saturate(1.05) brightness(1.02)" }}
                  />
                }
                style={{ height: "420px" }}
              />
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p
          className="mt-10 text-center font-inter font-light text-[11px] tracking-wide"
          style={{ color: "rgba(245,240,235,0.35)" }}
        >
          Individual results may vary. All treatments performed by qualified practitioners.
        </p>
      </div>
    </section>
  );
}
