import { useEffect, useRef, useState } from "react";
import { Facebook, Instagram, Music, Menu, X, ChevronDown, ChevronUp } from "lucide-react";
import logo from "@/assets/logo.png";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  {
    label: "Services",
    href: "#services",
    children: [
      { label: "DJ Services", href: "#dj-services" },
      { label: "Sound Installation", href: "#sound-installation" },
      { label: "Effects Lighting", href: "#effects-lighting" },
      { label: "Design Concepts", href: "#design-concepts" },
    ],
  },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const HEADER_OFFSET = 100;

function scrollToId(id: string) {
  const el = document.getElementById(id.replace("#", ""));
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleNav = (href: string) => {
    scrollToId(href);
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* TOPBAR — hidden on mobile, content moved to navsheet footer */}
      <div
        className={`hidden md:block transition-all duration-300 text-xs font-mono tracking-wider ${
          scrolled
            ? "bg-primary text-primary-foreground"
            : "bg-transparent text-foreground"
        }`}
      >
        <div className="max-w-site mx-auto section-pad flex items-center justify-between py-2">
          <div className="flex items-center gap-4">
            <a href="tel:2674561405" className="hover:underline">(267) 456-1405</a>
            <span className="opacity-30">|</span>
            <a href="mailto:jayrockwellentertainment@aol.com" className="hover:underline">
              jayrockwellentertainment@aol.com
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://www.facebook.com/JayRockwellEntertainment/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:opacity-70 transition-opacity"
            >
              <Facebook size={14} />
            </a>
            <a
              href="https://www.instagram.com/djjayrockwell/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:opacity-70 transition-opacity"
            >
              <Instagram size={14} />
            </a>
            <a
              href="https://soundcloud.com/djjayrockwell"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SoundCloud"
              className="hover:opacity-70 transition-opacity"
            >
              <Music size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-background border-b-2 border-primary"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-site mx-auto section-pad flex items-center justify-between py-3">
          {/* Logo */}
          <button onClick={() => handleNav("#home")} className="flex items-center gap-3 group">
            <img src={logo} alt="Jay Rockwell Entertainment" className="h-10 w-10 object-contain" />
            <span className="font-display text-sm tracking-widest uppercase hidden lg:block group-hover:text-primary transition-colors">
              Jay Rockwell
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  ref={dropdownRef}
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    className="font-display text-sm tracking-widest uppercase flex items-center gap-1 hover:text-primary transition-colors"
                    onClick={() => handleNav(link.href)}
                  >
                    {link.label}
                    <ChevronDown size={12} className={`transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 mt-2 bg-secondary border-2 border-primary min-w-[240px] z-50">
                      {link.children.map((child) => (
                        <button
                          key={child.href}
                          onClick={() => handleNav(child.href)}
                          className="block w-full text-left px-4 py-3 font-mono text-xs tracking-wider uppercase hover:bg-primary hover:text-primary-foreground transition-all"
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  className="font-display text-sm tracking-widest uppercase hover:text-primary transition-colors"
                >
                  {link.label}
                </button>
              )
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-foreground hover:text-primary transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* MOBILE NAVSHEET */}
      <div
        className={`fixed top-0 right-0 h-full w-[95%] max-w-[480px] bg-secondary border-l-2 border-primary z-[60] transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden overflow-y-auto flex flex-col`}
      >
        <div className="flex items-center justify-between p-6 border-b-2 border-border">
          <img src={logo} alt="Logo" className="h-10 w-10" />
          <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <X size={28} className="text-foreground hover:text-primary transition-colors" />
          </button>
        </div>
        <div className="p-6 space-y-1">
          {NAV_LINKS.map((link) =>
            link.children ? (
              <div key={link.label}>
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="w-full flex items-center justify-between py-4 font-display text-2xl tracking-widest uppercase border-b-2 border-border hover:text-primary transition-colors"
                >
                  {link.label}
                  {mobileServicesOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {mobileServicesOpen && (
                  <div className="pl-4 border-l-2 border-primary ml-2 mt-2 mb-2 space-y-1">
                    {link.children.map((child) => (
                      <button
                        key={child.href}
                        onClick={() => handleNav(child.href)}
                        className="block w-full text-left py-3 font-mono text-sm tracking-wider uppercase hover:text-primary transition-colors"
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="block w-full text-left py-4 font-display text-2xl tracking-widest uppercase border-b-2 border-border hover:text-primary transition-colors"
              >
                {link.label}
              </button>
            )
          )}
        </div>
        <div className="p-6 mt-auto bg-primary/10 border-t-2 border-primary grid grid-cols-3 gap-6">
          {/* Navigation column */}
          <div>
            <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">Navigation</p>
            <div className="space-y-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  className="block font-display text-sm tracking-widest uppercase text-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
          {/* Contact column — spans 2 cols */}
          <div className="col-span-2">
            <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">Contact</p>
            <a
              href="tel:2674561405"
              className="block font-mono text-sm text-muted-foreground hover:text-primary transition-colors mb-1"
            >
              (267) 456-1405
            </a>
            <a
              href="mailto:jayrockwellentertainment@aol.com"
              className="block font-mono text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              jayrockwellentertainment@aol.com
            </a>
            <p className="font-mono text-xs text-primary tracking-widest uppercase mt-5 mb-3">Social</p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/JayRockwellEntertainment/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2 border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.instagram.com/djjayrockwell/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://soundcloud.com/djjayrockwell"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SoundCloud"
                className="p-2 border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Music size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-background/80 z-[55] md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </header>
  );
}
