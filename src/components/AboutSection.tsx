import { useEffect, useRef } from "react";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: any;

    import("gsap").then(({ gsap }) => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          /* ── Horizontal scroll driver ──────────────── */
          const track = trackRef.current!;
          const panels = track.querySelectorAll<HTMLElement>(".about-panel");
          const totalScroll = track.scrollWidth - window.innerWidth;

          const mainTl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              pin: true,
              scrub: 0.8,
              start: "top top",
              end: () => `+=${totalScroll}`,
              invalidateOnRefresh: true,
            },
          });

          mainTl.to(track, {
            x: -totalScroll,
            ease: "none",
          });

          /* ── Panel 1: Headline ─────────────────────── */
          gsap.fromTo(
            ".p1-line",
            { y: 100, skewY: 5, opacity: 0 },
            {
              y: 0,
              skewY: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.15,
              ease: "power3.out",
              scrollTrigger: {
                trigger: panels[0],
                containerAnimation: mainTl,
                start: "left 80%",
                toggleActions: "play none none none",
              },
            }
          );

          gsap.fromTo(
            ".p1-rule",
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.2,
              ease: "power2.inOut",
              scrollTrigger: {
                trigger: panels[0],
                containerAnimation: mainTl,
                start: "left 60%",
                toggleActions: "play none none none",
              },
            }
          );

          /* ── Panel 2: Origin ───────────────────────── */
          gsap.fromTo(
            ".p2-ghost",
            { x: 0 },
            {
              x: -200,
              ease: "none",
              scrollTrigger: {
                trigger: panels[1],
                containerAnimation: mainTl,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );

          gsap.fromTo(
            ".p2-text",
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.2,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: panels[1],
                containerAnimation: mainTl,
                start: "left 60%",
                toggleActions: "play none none none",
              },
            }
          );

          /* ── Panel 3: Craft ────────────────────────── */
          gsap.fromTo(
            ".p3-word",
            { x: 120, skewX: -8, opacity: 0 },
            {
              x: 0,
              skewX: 0,
              opacity: 1,
              stagger: 0.12,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: panels[2],
                containerAnimation: mainTl,
                start: "left 60%",
                toggleActions: "play none none none",
              },
            }
          );

          gsap.fromTo(
            ".p3-desc",
            { x: 40, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              stagger: 0.15,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: {
                trigger: panels[2],
                containerAnimation: mainTl,
                start: "left 50%",
                toggleActions: "play none none none",
              },
            }
          );

          /* ── Panel 4: Network ──────────────────────── */
          gsap.fromTo(
            ".p4-stat",
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.15,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: panels[3],
                containerAnimation: mainTl,
                start: "left 60%",
                toggleActions: "play none none none",
              },
            }
          );

          gsap.fromTo(
            ".p4-closing",
            { y: 80, opacity: 0, skewY: 3 },
            {
              y: 0,
              opacity: 1,
              skewY: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: panels[3],
                containerAnimation: mainTl,
                start: "left 50%",
                toggleActions: "play none none none",
              },
            }
          );
        }, sectionRef);
      });
    });

    return () => ctx?.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="h-screen overflow-hidden"
    >
      {/* Horizontal track — 4 panels, each 100vw */}
      <div
        ref={trackRef}
        className="flex h-full w-[400vw]"
      >
        {/* ════════════ PANEL 1: THE HEADLINE ════════════ */}
        <div className="about-panel w-screen h-full shrink-0 bg-primary grid-overlay relative flex items-center section-pad overflow-hidden">
          <div className="max-w-site mx-auto w-full">
            <div className="overflow-hidden mb-2">
              <h2 className="p1-line font-display text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[10rem] xl:text-[12rem] uppercase leading-[0.82] tracking-tighter text-background">
                Sound &
              </h2>
            </div>
            <div className="overflow-hidden">
              <h2 className="p1-line font-display text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[10rem] xl:text-[12rem] uppercase leading-[0.82] tracking-tighter text-background">
                Light
              </h2>
            </div>

            {/* Sweeping horizontal rule */}
            <div className="p1-rule h-[3px] bg-background mt-8 mb-6 origin-left" />

            <div className="overflow-hidden">
              <p className="p1-line font-mono text-xs md:text-sm tracking-[0.3em] text-background/70 uppercase">
                Since 1997 — Philadelphia
              </p>
            </div>
          </div>

          {/* Large ghost text */}
          <span className="absolute right-[5%] bottom-[8%] font-display text-[20vw] leading-none text-background/[0.06] uppercase tracking-tighter pointer-events-none select-none">
            JREC
          </span>
        </div>

        {/* ════════════ PANEL 2: THE ORIGIN ════════════ */}
        <div className="about-panel w-screen h-full shrink-0 bg-background grid-overlay relative flex items-center section-pad overflow-hidden">
          {/* Ghost year — parallax drift */}
          <span className="p2-ghost absolute left-[5%] top-1/2 -translate-y-1/2 font-display text-[30vw] md:text-[25vw] leading-none text-primary/[0.07] uppercase tracking-tighter pointer-events-none select-none">
            1997
          </span>

          {/* Vertical accent line */}
          <div className="absolute left-[50%] top-0 bottom-0 w-px bg-primary/10 hidden lg:block" />

          <div className="relative z-10 max-w-site mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Big statement */}
            <div className="flex flex-col justify-center">
              <span className="p2-text font-mono text-xs tracking-[0.3em] text-primary uppercase block mb-6">
                About — The Legacy
              </span>

              <h2 className="p2-text font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase leading-[0.85] tracking-tight mb-8">
                <span className="text-foreground">Since 1997</span>
                <br />
                <span className="text-primary">Philadelphia</span>
                <br />
                <span className="text-foreground">Nightlife.</span>
              </h2>

              <div className="p2-text h-[3px] w-24 bg-primary" />
            </div>

            {/* Right: Story text — condensed on mobile, full on desktop */}
            <div className="flex flex-col justify-center text-muted-foreground font-body text-sm md:text-base leading-relaxed">
              {/* Mobile: single summary */}
              <p className="p2-text md:hidden">
                Jay Rockwell Entertainment Concepts In Lighting &amp; Sound is a
                Philadelphia-based business focused on DJ work, professional
                sound system installation, effects lighting, and club &amp; bar
                concept support. Resident DJ at Brasil's Nightclub since 1997.
              </p>
              {/* Desktop: full story */}
              <div className="hidden md:block space-y-6">
                <p className="p2-text">
                  Jay Rockwell Entertainment Concepts In Lighting &amp; Sound is a
                  Philadelphia business focused on DJ work, professional sound
                  system installation, effects lighting, and club &amp; bar concept
                  support.
                </p>
                <p className="p2-text">
                  The business serves nightlife and entertainment-focused spaces
                  that need working sound and lighting setups for clubs, bars,
                  and similar venues. Resident DJ at Brasil's Nightclub since
                  1997, Jay Rockwell has provided the inspiration and music that
                  has been part of Philadelphia nightlife for decades.
                </p>
                <p className="p2-text">
                  Referenced in Visit Philly as the resident DJ who "keeps the
                  crowd moving all night long," the business bridges DJ
                  entertainment and the technical side of club and bar sound and
                  lighting systems.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ════════════ PANEL 3: THE CRAFT ════════════ */}
        <div className="about-panel w-screen h-full shrink-0 bg-secondary grid-overlay relative flex items-center section-pad overflow-hidden">
          <div className="max-w-site mx-auto w-full">
            <span className="p3-word font-mono text-xs tracking-[0.3em] text-primary uppercase block mb-6 md:mb-8">
              Disciplines
            </span>

            {/* Mobile: compact 2x2 grid with word + description together */}
            <div className="grid grid-cols-2 gap-4 md:hidden">
              {[
                { word: "Design", desc: "Club & bar concept development" },
                { word: "Space", desc: "Layout & atmosphere planning" },
                { word: "Light", desc: "Effects & venue lighting" },
                { word: "Sound", desc: "Pro audio installation" },
              ].map((item) => (
                <div key={item.word} className="p3-word border-b border-border pb-3">
                  <h3 className="font-display text-3xl uppercase leading-[0.85] tracking-tight text-foreground mb-1">
                    {item.word}<span className="text-primary">.</span>
                  </h3>
                  <span className="font-body text-[11px] text-muted-foreground leading-snug">
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>

            {/* Desktop: big words left + descriptions right */}
            <div className="hidden md:grid md:grid-cols-2 gap-20">
              <div className="space-y-6">
                {["Design", "Space", "Light", "Sound"].map((word) => (
                  <div key={word} className="overflow-hidden">
                    <h3 className="p3-word font-display text-7xl lg:text-8xl uppercase leading-[0.85] tracking-tight text-foreground">
                      {word}
                      <span className="text-primary">.</span>
                    </h3>
                  </div>
                ))}
              </div>

              <div className="flex flex-col justify-center space-y-8">
                {[
                  {
                    label: "Design",
                    desc: "Club & bar concept development. Planning around sound, lighting, and overall entertainment setup.",
                  },
                  {
                    label: "Space",
                    desc: "Layout & atmosphere planning. Sound and lighting layout input for new or updated venue spaces.",
                  },
                  {
                    label: "Light",
                    desc: "Effects & venue lighting. Practical effects lighting that supports the venue atmosphere.",
                  },
                  {
                    label: "Sound",
                    desc: "Pro sound system installation. Dependable audio setup and performance for venues.",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p3-desc border-b border-border pb-6"
                  >
                    <span className="font-display text-sm uppercase text-primary block mb-2 tracking-wider">
                      {item.label}
                    </span>
                    <span className="font-body text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ════════════ PANEL 4: THE NETWORK ════════════ */}
        <div className="about-panel w-screen h-full shrink-0 bg-primary grid-overlay relative flex items-center section-pad overflow-hidden">
          <div className="max-w-site mx-auto w-full">
            {/* Stats row */}
            <div className="flex flex-wrap gap-12 md:gap-20 mb-16">
              {[
                { value: "1997", label: "Since" },
                { value: "4", label: "Services" },
                { value: "PHL", label: "Based" },
              ].map((stat) => (
                <div key={stat.label} className="p4-stat">
                  <div className="font-display text-6xl md:text-8xl lg:text-9xl text-background leading-none tracking-tight uppercase">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] md:text-xs tracking-[0.3em] text-background/60 uppercase mt-2">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Closing statement */}
            <div className="overflow-hidden mb-10">
              <h2 className="p4-closing font-display text-3xl sm:text-4xl md:text-5xl lg:text-7xl uppercase leading-[0.85] tracking-tight text-background">
                Philadelphia's Nightlife,
                <br />
                Engineered.
              </h2>
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-4 p4-stat">
              <a
                href="https://brasilsnightclub-philly.com/about/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] tracking-[0.2em] uppercase border-2 border-background px-5 py-3 text-background hover:bg-background hover:text-primary transition-all duration-150"
              >
                Brasil's Nightclub →
              </a>
              <a
                href="https://www.visitphilly.com/things-to-do/food-drink/brasils-nightclub/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] tracking-[0.2em] uppercase border-2 border-background px-5 py-3 text-background hover:bg-background hover:text-primary transition-all duration-150"
              >
                Visit Philly →
              </a>
            </div>
          </div>

          {/* Ghost decorative */}
          <span className="absolute right-[3%] top-[10%] font-display text-[18vw] leading-none text-background/[0.06] uppercase tracking-tighter pointer-events-none select-none">
            EST.
          </span>
        </div>
      </div>
    </section>
  );
}
