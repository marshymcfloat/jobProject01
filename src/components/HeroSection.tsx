import { useEffect, useRef } from "react";

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let gsapInstance: typeof import("gsap") | null = null;
    import("gsap").then((gsap) => {
      gsapInstance = gsap;
      const tl = gsap.gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".hero-headline span",
        { y: 120, opacity: 0, skewY: 8 },
        { y: 0, opacity: 1, skewY: 0, duration: 1, stagger: 0.12 }
      )
        .fromTo(
          ".hero-sub",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.4"
        )
        .fromTo(
          ".hero-cta",
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6 },
          "-=0.3"
        );
    });
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-end pb-24 md:pb-32 section-pad grid-overlay overflow-hidden"
    >
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

      {/* Decorative grid lines */}
      <div className="absolute top-1/4 left-[4vw] w-px h-1/2 bg-primary/20" />
      <div className="absolute top-1/3 right-[20vw] w-px h-1/3 bg-primary/10" />

      <div className="relative z-10 max-w-site mx-auto w-full">
        {/* Label */}
        <div className="font-mono text-xs tracking-[0.3em] text-primary mb-8 uppercase">
          Philadelphia — Est. 1997
        </div>

        {/* Headline */}
        <h1 className="hero-headline font-display text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] leading-[0.85] tracking-tight uppercase mb-8">
          <span className="block overflow-hidden">
            <span className="inline-block">Lighting.</span>
          </span>
          <span className="block overflow-hidden">
            <span className="inline-block">Sound.</span>
          </span>
          <span className="block overflow-hidden text-primary">
            <span className="inline-block">Atmosphere.</span>
          </span>
        </h1>

        {/* Sub */}
        <p className="hero-sub font-body text-base md:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
          Jay Rockwell Entertainment delivers DJ services, sound system
          installation, and lighting design for clubs, bars, and entertainment
          venues across Philadelphia.
        </p>

        {/* CTA */}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById("contact");
            if (el) {
              const top = el.getBoundingClientRect().top + window.scrollY - 100;
              window.scrollTo({ top, behavior: "smooth" });
            }
          }}
          className="hero-cta inline-block bg-primary text-primary-foreground font-display text-sm tracking-[0.2em] uppercase px-8 py-4 border-2 border-primary hover:bg-transparent hover:text-primary transition-all duration-150 active:scale-[0.98]"
        >
          Book a Project
        </a>
      </div>

      {/* Large decorative text */}
      <div className="absolute right-[4vw] top-1/2 -translate-y-1/2 hidden xl:block">
        <span className="font-display text-[12rem] leading-none text-foreground/[0.03] uppercase tracking-tighter block"
          style={{ writingMode: "vertical-rl" }}>
          JREC
        </span>
      </div>
    </section>
  );
}
