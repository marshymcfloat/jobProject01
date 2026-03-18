import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import MarqueeStrip from "@/components/MarqueeStrip";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import ContactSection from "@/components/ContactSection";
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

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      return () => lenis.destroy();
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <MarqueeStrip />
      <ServicesSection />
      <AboutSection />
      <GallerySection />
      <ContactSection />
      <MapSection />
      <FooterSection />
    </div>
  );
}
