import { useEffect, useRef } from "react";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    import("gsap").then((gsap) => {
      import("gsap/ScrollTrigger").then((ScrollTriggerMod) => {
        gsap.gsap.registerPlugin(ScrollTriggerMod.ScrollTrigger);
        gsap.gsap.fromTo(
          ".about-content",
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    });
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-32 md:py-48 section-pad bg-secondary">
      <div className="max-w-site mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 about-content">
          {/* Left: Vertical text */}
          <div className="lg:col-span-2 relative">
            <div className="lg:sticky lg:top-32">
              <span
                className="font-display text-6xl lg:text-8xl uppercase text-primary/20 tracking-tighter leading-none hidden lg:block"
                style={{ writingMode: "vertical-rl" }}
              >
                Since 1997
              </span>
              <span className="font-display text-5xl uppercase text-primary/20 tracking-tighter lg:hidden block mb-6">
                Since 1997
              </span>
            </div>
          </div>

          {/* Center: Story */}
          <div className="lg:col-span-6">
            <span className="font-mono text-xs tracking-[0.3em] text-primary uppercase block mb-6">
              About
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase mb-8">
              The Legacy
            </h2>

            <div className="space-y-6 text-muted-foreground font-body text-sm leading-relaxed">
              <p>
                Jay Rockwell Entertainment Concepts In Lighting & Sound is a
                Philadelphia-based business specializing in DJ services,
                professional sound system installation, and effects lighting for
                nightlife venues.
              </p>
              <p>
                The company focuses on practical, performance-driven setups that
                support clubs, bars, and entertainment spaces. Resident DJ at
                Brasil's Nightclub since 1997, Jay Rockwell has been a staple of
                the Philadelphia entertainment scene for over 25 years.
              </p>
              <p>
                Referenced in Visit Philly and Trini Jungle Juice as a fixture of
                Philadelphia nightlife, the business bridges the gap between
                professional DJ entertainment and the technical construction of
                club and bar sound and lighting systems.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://brasilsnightclub-philly.com/about/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] tracking-[0.2em] uppercase border-2 border-foreground px-4 py-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-150"
              >
                Brasil's Nightclub →
              </a>
              <a
                href="https://www.visitphilly.com/things-to-do/food-drink/brasils-nightclub/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] tracking-[0.2em] uppercase border-2 border-foreground px-4 py-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-150"
              >
                Visit Philly →
              </a>
            </div>
          </div>

          {/* Right: Technical specs */}
          <div className="lg:col-span-4 border-l-0 lg:border-l-2 border-border lg:pl-8">
            <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground uppercase block mb-8">
              Disciplines
            </span>
            <div className="space-y-8">
              {[
                { label: "Design", desc: "Club & bar concept development" },
                { label: "Space", desc: "Layout & atmosphere planning" },
                { label: "Light", desc: "Effects & venue lighting" },
                { label: "Sound", desc: "Pro audio installation & config" },
              ].map((item) => (
                <div key={item.label} className="border-b border-border pb-6">
                  <span className="font-display text-xl uppercase text-primary block mb-1">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground tracking-wider">
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
