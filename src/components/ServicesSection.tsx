import { useEffect, useRef, useCallback } from "react";

const SERVICES = [
  {
    id: "dj-services",
    number: "01",
    title: "DJ Services",
    description:
      "Club DJ performances, bar and nightlife events, entertainment bookings. Professional DJ presence rooted in 25+ years of Philadelphia nightlife experience.",
    tags: ["Nightlife", "Club Events", "Entertainment"],
  },
  {
    id: "sound-installation",
    number: "02",
    title: "Sound Systems",
    description:
      "Professional sound system installation, venue audio setup, and sound system planning and configuration for clubs, bars, and entertainment venues.",
    tags: ["Pro Audio", "Venue Setup", "Configuration"],
  },
  {
    id: "effects-lighting",
    number: "03",
    title: "Effects Lighting",
    description:
      "Effects lighting design, venue lighting setup, and lighting for nightlife environments. Creating atmosphere through controlled light.",
    tags: ["Atmosphere", "LED", "Venue Lighting"],
  },
  {
    id: "design-concepts",
    number: "04",
    title: "Venue Design",
    description:
      "Club and bar concept development, sound and lighting layout planning, atmosphere and experience design for entertainment venues.",
    tags: ["Concept Dev", "Layout", "Experience"],
  },
];

function ServiceRow({
  service,
}: {
  service: (typeof SERVICES)[number];
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = rowRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--splash-x", `${x}%`);
      el.style.setProperty("--splash-y", `${y}%`);
    },
    []
  );

  const scrollToContact = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const el = document.getElementById("contact");
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top, behavior: "smooth" });
      }
    },
    []
  );

  return (
    <div
      ref={rowRef}
      id={service.id}
      className="service-item service-row group relative overflow-hidden cursor-pointer"
      onMouseEnter={handleMouseEnter}
    >
      {/* Yellow ink flood — expands from cursor on hover */}
      <div className="service-flood absolute inset-0 bg-primary z-0" />

      {/* Ink splatter blobs — decorative chaos */}
      <div className="service-blob service-blob-1 absolute z-0" />
      <div className="service-blob service-blob-2 absolute z-0" />
      <div className="service-blob service-blob-3 absolute z-0" />

      {/* Content */}
      <div className="relative z-10 section-pad">
        <div className="max-w-site mx-auto flex flex-col md:flex-row md:items-center gap-4 md:gap-8 py-8 md:py-10">
          {/* Number */}
          <span className="font-mono text-xs tracking-wider text-primary group-hover:text-background transition-colors duration-300">
            {service.number}
          </span>

          {/* Title — MASSIVE */}
          <h3 className="font-display text-[2.5rem] sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7rem] uppercase leading-[0.85] tracking-tight text-foreground group-hover:text-background transition-colors duration-300 flex-1">
            {service.title}
          </h3>

          {/* Description + Tags — always visible on mobile, hover-reveal on desktop */}
          <div className="service-info md:max-w-xs lg:max-w-sm shrink-0">
            <p className="font-body text-sm font-light leading-relaxed text-muted-foreground group-hover:text-background/70 transition-colors duration-300 mb-3">
              {service.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[9px] tracking-wider uppercase border border-border group-hover:border-background/30 px-2 py-0.5 text-muted-foreground group-hover:text-background/60 transition-colors duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <a
            href="#contact"
            onClick={scrollToContact}
            className="font-mono text-[10px] tracking-[0.2em] uppercase border-2 border-foreground px-5 py-3 text-foreground group-hover:border-background group-hover:text-background hover:!bg-background hover:!text-primary transition-all duration-300 active:scale-[0.98] shrink-0 self-end md:self-center"
          >
            Inquire →
          </a>
        </div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-border group-hover:bg-background/20 transition-colors duration-300 z-10" />
    </div>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    import("gsap").then((gsap) => {
      import("gsap/ScrollTrigger").then((ScrollTriggerMod) => {
        gsap.gsap.registerPlugin(ScrollTriggerMod.ScrollTrigger);
        const items = sectionRef.current?.querySelectorAll(".service-item");
        items?.forEach((item, i) => {
          gsap.gsap.fromTo(
            item,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: i * 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: item,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      });
    });
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-24 md:py-40">
      {/* Section header */}
      <div className="section-pad">
        <div className="max-w-site mx-auto flex items-start justify-between mb-16 md:mb-24 border-b-2 border-border pb-8">
          <div>
            <span className="font-mono text-xs tracking-[0.3em] text-primary uppercase block mb-3">
              What We Do
            </span>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl uppercase">
              Services
            </h2>
          </div>
          <span className="font-mono text-xs text-muted-foreground tracking-wider hidden md:block mt-2">
            [04 DISCIPLINES]
          </span>
        </div>
      </div>

      {/* Service rows — full bleed */}
      <div className="border-t border-border">
        {SERVICES.map((service) => (
          <ServiceRow key={service.id} service={service} />
        ))}
      </div>

      {/* Mid-page statement */}
      <div className="section-pad mt-24">
        <div className="max-w-site mx-auto border-2 border-primary p-6 md:p-10 text-center">
          <span className="font-display text-3xl md:text-5xl lg:text-6xl uppercase text-primary tracking-wider">
            25 Years of Sound & Light
          </span>
        </div>
      </div>
    </section>
  );
}
