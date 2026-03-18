import { useEffect, useRef } from "react";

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
    title: "Sound System Installation",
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
    title: "Club & Bar Design Concepts",
    description:
      "Club and bar concept development, sound and lighting layout planning, atmosphere and experience design for entertainment venues.",
    tags: ["Concept Dev", "Layout", "Experience"],
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    import("gsap").then((gsap) => {
      import("gsap/ScrollTrigger").then((ScrollTriggerMod) => {
        gsap.gsap.registerPlugin(ScrollTriggerMod.ScrollTrigger);
        const items = sectionRef.current?.querySelectorAll(".service-item");
        items?.forEach((item) => {
          gsap.gsap.fromTo(
            item,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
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
    <section id="services" ref={sectionRef} className="py-32 md:py-48 section-pad">
      <div className="max-w-site mx-auto">
        {/* Section header */}
        <div className="flex items-start justify-between mb-20 border-b-2 border-border pb-8">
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

        {/* Intro */}
        <p className="font-body text-lg text-muted-foreground max-w-2xl mb-16">
          Professional sound, lighting, and entertainment design tailored for
          nightlife environments.
        </p>

        {/* Service Index */}
        <div className="space-y-0">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="service-item border-t-2 border-border group"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-10 md:py-14">
                {/* Number */}
                <div className="md:col-span-1">
                  <span className="font-mono text-xs text-primary tracking-wider">
                    {service.number}
                  </span>
                </div>

                {/* Title */}
                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl md:text-3xl uppercase group-hover:text-primary transition-colors duration-150">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="md:col-span-5">
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] tracking-wider uppercase border border-border px-3 py-1 text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="md:col-span-2 flex items-start justify-end">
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
                    className="font-mono text-[10px] tracking-[0.2em] uppercase border-2 border-foreground px-4 py-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-150 active:scale-[0.98]"
                  >
                    Inquire
                  </a>
                </div>
              </div>
            </div>
          ))}
          {/* Bottom border */}
          <div className="border-t-2 border-border" />
        </div>

        {/* Mid-page marquee */}
        <div className="mt-24 border-2 border-primary p-6 md:p-10 text-center">
          <span className="font-display text-3xl md:text-5xl lg:text-6xl uppercase text-primary tracking-wider">
            25 Years of Sound & Light
          </span>
        </div>
      </div>
    </section>
  );
}
