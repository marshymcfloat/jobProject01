import { Facebook, Instagram, Music } from "lucide-react";
import logo from "@/assets/logo.png";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

function scrollToId(id: string) {
  const el = document.getElementById(id.replace("#", ""));
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export default function FooterSection() {
  return (
    <footer className="bg-background border-t-2 border-border">
      <div className="max-w-site mx-auto section-pad py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Jay Rockwell Entertainment" className="h-12 w-12 object-contain" loading="lazy" />
              <div>
                <span className="font-display text-lg tracking-[0.25em] uppercase text-primary leading-tight block">
                  Jay Rockwell
                </span>
                <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-primary/60">
                  Entertainment
                </span>
              </div>
            </div>
            <p className="font-mono text-xs text-muted-foreground leading-relaxed">
              Concepts In Lighting &amp; Sound. DJ services, sound installation, effects lighting, and club &amp; bar design concepts in Philadelphia.
            </p>
          </div>

          {/* Navigation + Contact side-by-side on mobile */}
          <div className="col-span-1 md:col-span-2 grid grid-cols-3 gap-6 md:gap-8">
            {/* Navigation */}
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase block mb-6">
                Navigation
              </span>
              <div className="space-y-3">
                {FOOTER_LINKS.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => scrollToId(link.href)}
                    className="block font-display text-sm tracking-widest uppercase hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact — spans 2 cols for more room */}
            <div className="col-span-2">
              <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase block mb-6">
                Contact
              </span>
              <div className="space-y-3 font-mono text-[10px] sm:text-xs text-muted-foreground">
                <p>1820 E Glenwood Ave</p>
                <p>Philadelphia, PA 19134</p>
                <a href="tel:2674561405" className="block hover:text-primary transition-colors">
                  (267) 456-1405
                </a>
                <a
                  href="mailto:jayrockwellentertainment@aol.com"
                  className="block hover:text-primary transition-colors break-all"
                >
                  jayrockwellentertainment@aol.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Social */}
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase block mb-6">
              Social
            </span>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/JayRockwellEntertainment/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="border-2 border-border p-3 hover:border-primary hover:text-primary transition-all duration-150"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/djjayrockwell/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="border-2 border-border p-3 hover:border-primary hover:text-primary transition-all duration-150"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://soundcloud.com/djjayrockwell"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SoundCloud"
                className="border-2 border-border p-3 hover:border-primary hover:text-primary transition-all duration-150"
              >
                <Music size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t-2 border-border">
        <div className="max-w-site mx-auto section-pad py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
          <span className="font-mono text-[10px] text-muted-foreground tracking-wider">
            © 2026 Jay Rockwell Entertainment Concepts In Lighting & Sound. All rights reserved.
          </span>
          <span className="font-mono text-[10px] text-muted-foreground tracking-wider">
            Triangle Building, 1820 E Glenwood Ave, Philadelphia, PA 19134
          </span>
        </div>
      </div>
    </footer>
  );
}
