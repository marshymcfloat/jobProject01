import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import MarqueeStrip from "@/components/MarqueeStrip";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import ContactSection from "@/components/ContactSection";
import ReviewStrip from "@/components/ReviewStrip";
import MapSection from "@/components/MapSection";
import FooterSection from "@/components/FooterSection";

export default function Index() {
  useEffect(() => {
    // Initialize Lenis smooth scroll
    import("lenis").then((LenisModule) => {
      const lenis = new LenisModule.default({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      // Expose for useLockScroll hook
      (window as any).__lenis = lenis;

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      return () => {
        lenis.destroy();
        delete (window as any).__lenis;
      };
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:tracking-widest focus:uppercase">
        Skip to content
      </a>
      <Navigation />
      <div id="main">
      <HeroSection />
      <MarqueeStrip />
      <ServicesSection />
      <AboutSection />
      <ReviewStrip />
      <GallerySection />
      <ContactSection />
      <MapSection />
      <FooterSection />
      </div>
    </div>
  );
}
