import { useEffect, useRef } from "react";
import logo from "@/assets/logo.png";

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    import("gsap").then(({ gsap }) => {
      /* Hide everything before choreography */
      gsap.set(
        [
          ".portal-stars",
          ".portal-ambient",
          ".portal-mountains",
          ".portal-grid-wrapper",
          ".portal-rings",
          ".portal-scanlines",
        ],
        { opacity: 0 }
      );
      gsap.set(".portal-logo-wrap", { scale: 0, opacity: 0 });
      gsap.set(".hero-word", { y: 50, opacity: 0 });
      gsap.set(".hero-label", { y: 15, opacity: 0 });
      gsap.set(".hero-sub", { y: 25, opacity: 0 });
      gsap.set(".hero-cta", { scale: 0.9, opacity: 0 });
      gsap.set(".hero-stats .hero-stat", { y: 20, opacity: 0 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl
        /* Phase 1 — Void awakens */
        .to(".portal-stars", { opacity: 1, duration: 1.2 }, 0)
        .to(".portal-ambient", { opacity: 1, duration: 1.5 }, 0.2)
        .to(".portal-mountains", { opacity: 1, duration: 1.2 }, 0.4)

        /* Phase 2 — Portal opens */
        .to(
          ".portal-logo-wrap",
          { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(2)" },
          0.8
        )

        /* Phase 3 — Shockwave rings */
        .to(
          ".portal-rings",
          { opacity: 1, duration: 0.4, ease: "power2.inOut" },
          1.3
        )

        /* Phase 4 — Grid materializes */
        .to(
          ".portal-grid-wrapper",
          { opacity: 1, duration: 1.2, ease: "power2.inOut" },
          1.4
        )

        /* Phase 5 — Scanlines */
        .to(".portal-scanlines", { opacity: 1, duration: 0.8 }, 1.6)

        /* Phase 6 — Label drops in above headline */
        .to(".hero-label", { y: 0, opacity: 1, duration: 0.5 }, 1.7)

        /* Phase 7 — Headline words reveal across */
        .to(
          ".hero-word",
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 },
          1.85
        )

        /* Phase 8 — Below portal: sub, CTA, stats */
        .to(".hero-sub", { y: 0, opacity: 1, duration: 0.7 }, 2.3)
        .to(".hero-cta", { scale: 1, opacity: 1, duration: 0.5 }, 2.5)
        .to(
          ".hero-stats .hero-stat",
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
          2.6
        );
    });
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen section-pad overflow-hidden"
    >
      {/* ── 1. Dark cyberpunk sky ── */}
      <div className="portal-sky absolute inset-0 z-0">
        <div className="portal-stars absolute inset-0" />
      </div>

      {/* ── 2. Ambient radial glow ── */}
      <div className="portal-ambient absolute inset-0 z-[1]" />

      {/* ── 3. Portal core: logo + shockwave rings ── */}
      <div
        className="absolute z-[2] inset-0 flex items-center justify-center pointer-events-none"
        style={{ paddingBottom: "4vh" }}
      >
        <div className="portal-rings relative">
          <div className="portal-ring" />
          <div className="portal-ring" />
          <div className="portal-ring" />
          <div className="portal-ring" />
          <div className="portal-ring" />

          <div className="portal-logo-wrap relative z-10" style={{ opacity: 0 }}>
            <img
              src={logo}
              alt="Jay Rockwell Entertainment"
              className="portal-logo-img w-28 sm:w-36 md:w-48 lg:w-56 h-auto"
            />
          </div>
        </div>
      </div>

      {/* ── 4. Mountain Silhouettes ── */}
      <div className="portal-mountains absolute z-[4] inset-x-0 bottom-[34%] md:bottom-[38%] h-[20vh]" />

      {/* ── 5. Perspective Grid Floor ── */}
      <div className="portal-grid-wrapper absolute z-[3] inset-x-0 bottom-0 h-[45%] md:h-[40%] overflow-hidden">
        <div className="portal-grid absolute inset-0" />
      </div>

      {/* ── 6. Scanline overlay ── */}
      <div className="portal-scanlines absolute inset-0 z-[7]" />

      {/* ── 7. Fog/Fade overlays ── */}
      <div className="absolute z-[6] inset-0 bg-gradient-to-b from-background/60 via-transparent to-transparent pointer-events-none" />
      <div className="absolute z-[6] inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />

      {/* ── 8. Center Stage Layout ── */}
      <div className="relative z-10 max-w-site mx-auto w-full h-screen flex flex-col items-center justify-center text-center">
        {/* ── Mobile spacer to push content lower ── */}
        <div className="h-[8vh] md:h-0" />

        {/* ── Top: Label ── */}
        <div className="hero-label font-mono text-[0.65rem] md:text-xs tracking-[0.4em] text-primary mb-6 md:mb-8 uppercase">
          Philadelphia — Since 1997
        </div>

        {/* ── Headline: single horizontal line on desktop, stacked on mobile ── */}
        <h1 className="font-display leading-[0.85] tracking-tight uppercase mb-10 md:mb-16">
          {/* Mobile: stacked */}
          <span className="block md:hidden">
            <span className="hero-word block text-5xl sm:text-7xl portal-neon-text">
              Lighting.
            </span>
            <span className="hero-word block text-5xl sm:text-7xl portal-neon-text">
              Sound.
            </span>
            <span className="hero-word block text-5xl sm:text-7xl text-primary portal-neon-text portal-neon-text--primary">
              Atmosphere.
            </span>
          </span>
          {/* Desktop: one line with separator dots */}
          <span className="hidden md:flex items-baseline justify-center gap-4 lg:gap-6">
            <span className="hero-word text-6xl lg:text-7xl xl:text-8xl portal-neon-text">
              Lighting
            </span>
            <span className="hero-word text-primary text-3xl lg:text-4xl">·</span>
            <span className="hero-word text-6xl lg:text-7xl xl:text-8xl portal-neon-text">
              Sound
            </span>
            <span className="hero-word text-primary text-3xl lg:text-4xl">·</span>
            <span className="hero-word text-6xl lg:text-7xl xl:text-8xl text-primary portal-neon-text portal-neon-text--primary">
              Atmosphere
            </span>
          </span>
        </h1>

        {/* ── Portal logo sits here visually (positioned absolutely) ── */}

        {/* ── Spacer to push content below the portal area ── */}
        <div className="h-[18vh] md:h-[22vh]" />

        {/* ── Below portal: description ── */}
        <p className="hero-sub font-body text-sm md:text-base font-light tracking-wide text-muted-foreground max-w-lg mb-8 leading-relaxed">
          <span className="hidden md:inline">
            Lighting, sound, and DJ services for clubs, bars, and events
            in Philadelphia. Sound system installation, effects lighting,
            and club &amp; bar design concepts.
          </span>
          <span className="md:hidden">
            DJ services, sound installation &amp; effects lighting for
            clubs, bars, and events in Philadelphia.
          </span>
        </p>

        {/* ── CTA ── */}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById("contact");
            if (el) {
              const top =
                el.getBoundingClientRect().top + window.scrollY - 100;
              window.scrollTo({ top, behavior: "smooth" });
            }
          }}
          className="hero-cta inline-block bg-primary text-primary-foreground font-display text-xs md:text-sm tracking-[0.2em] uppercase px-10 py-5 border-2 border-primary hover:bg-transparent hover:text-primary transition-all duration-150 active:scale-[0.98] mb-10"
        >
          Book a Project
        </a>

        {/* ── Stats ── */}
        <div className="hero-stats flex items-center gap-8 md:gap-12">
          <div className="hero-stat text-center">
            <div className="font-display text-2xl md:text-3xl text-foreground leading-none mb-1">
              1997<span className="text-primary">.</span>
            </div>
            <div className="font-mono text-[0.55rem] tracking-[0.2em] text-muted-foreground uppercase">
              Since
            </div>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="hero-stat text-center">
            <div className="font-display text-2xl md:text-3xl text-foreground leading-none mb-1">
              4<span className="text-primary">x</span>
            </div>
            <div className="font-mono text-[0.55rem] tracking-[0.2em] text-muted-foreground uppercase">
              Services
            </div>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="hero-stat text-center">
            <div className="font-display text-2xl md:text-3xl text-foreground leading-none mb-1">
              PHL<span className="text-primary">.</span>
            </div>
            <div className="font-mono text-[0.55rem] tracking-[0.2em] text-muted-foreground uppercase">
              Based
            </div>
          </div>
        </div>
      </div>

      {/* ── 9. JREC decorative text ── */}
      <div className="absolute right-[4vw] top-1/2 -translate-y-1/2 hidden xl:block z-[11]">
        <span
          className="font-display text-[12rem] leading-none text-foreground/[0.03] uppercase tracking-tighter block"
          style={{ writingMode: "vertical-rl" }}
        >
          JREC
        </span>
      </div>
    </section>
  );
}
