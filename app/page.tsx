import dynamic from "next/dynamic";
import PageLoader from "@/components/PageLoader";
import LenisProvider from "@/components/LenisProvider";
import CustomCursor from "@/components/CustomCursor";
import Navigation from "@/components/Navigation";
import MarqueeStrip from "@/components/MarqueeStrip";
import TreatmentsSection from "@/components/TreatmentsSection";
import EditorialQuote from "@/components/EditorialQuote";
import ProcessSection from "@/components/ProcessSection";
import ReviewsSection from "@/components/ReviewsSection";
import Footer from "@/components/Footer";

// Dynamic imports for heavy/client-only components
const HeroSection = dynamic(() => import("@/components/HeroSection"), {
  ssr: false,
});

const BeforeAfterSection = dynamic(
  () => import("@/components/BeforeAfterSection"),
  { ssr: false }
);

const AboutSection = dynamic(() => import("@/components/AboutSection"), {
  ssr: false,
});

const ContactSection = dynamic(() => import("@/components/ContactSection"), {
  ssr: false,
});

const BookingCTA = dynamic(() => import("@/components/BookingCTA"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      {/* Global providers & UI chrome */}
      <PageLoader />
      <LenisProvider />
      <CustomCursor />
      <Navigation />

      <main>
        {/* 1. Hero */}
        <HeroSection />

        {/* 2. Marquee trust strip */}
        <MarqueeStrip />

        {/* 3. Treatments */}
        <TreatmentsSection />

        {/* 4. Before & After */}
        <BeforeAfterSection />

        {/* 5. Editorial quote interlude */}
        <EditorialQuote />

        {/* 6. About */}
        <AboutSection />

        {/* 7. Process */}
        <ProcessSection />

        {/* 8. Reviews */}
        <ReviewsSection />

        {/* 9. Contact + Spline robot + Map */}
        <ContactSection />

        {/* 10. Booking CTA with video */}
        <BookingCTA />
      </main>

      <Footer />
    </>
  );
}
