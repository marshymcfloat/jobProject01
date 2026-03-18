import { useState } from "react";

const SERVICE_OPTIONS = [
  "DJ Services",
  "Sound System Installation",
  "Effects Lighting",
  "Club & Bar Design Concepts",
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    venue: "",
    service: "",
    message: "",
    consent: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission placeholder
    alert("Thank you for your inquiry. We will be in touch.");
  };

  return (
    <section id="contact" className="py-32 md:py-48 section-pad bg-secondary">
      <div className="max-w-site mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <div>
            <span className="font-mono text-xs tracking-[0.3em] text-primary uppercase block mb-6">
              Inquire
            </span>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl uppercase mb-8">
              Contact
            </h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-12 max-w-md">
              Get in touch to ask about services or book a project.
            </p>

            <div className="space-y-6">
              <div className="border-b border-border pb-4">
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase block mb-1">
                  Phone
                </span>
                <a
                  href="tel:2674561405"
                  className="font-display text-xl uppercase hover:text-primary transition-colors"
                >
                  (267) 456-1405
                </a>
              </div>
              <div className="border-b border-border pb-4">
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase block mb-1">
                  Email
                </span>
                <a
                  href="mailto:jayrockwellentertainment@aol.com"
                  className="font-display text-lg uppercase hover:text-primary transition-colors break-all"
                >
                  jayrockwellentertainment@aol.com
                </a>
              </div>
              <div className="border-b border-border pb-4">
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase block mb-1">
                  Location
                </span>
                <span className="font-body text-sm text-muted-foreground">
                  Triangle Building, 1820 E Glenwood Ave
                  <br />
                  Philadelphia, PA 19134
                </span>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border-2 border-border px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent border-2 border-border px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                  Venue / Company
                </label>
                <input
                  type="text"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  className="w-full bg-transparent border-2 border-border px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary outline-none transition-colors"
                  placeholder="Venue or company name"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                  Service Needed
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full bg-transparent border-2 border-border px-4 py-3 font-body text-sm text-foreground focus:border-primary outline-none transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="bg-secondary">Select a service</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-secondary">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-transparent border-2 border-border px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary outline-none transition-colors resize-none"
                  placeholder="Tell us about your project…"
                />
              </div>

              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  required
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  className="mt-0.5 w-4 h-4 shrink-0 appearance-none border-2 border-border checked:bg-primary checked:border-primary cursor-pointer transition-colors"
                />
                <span className="font-mono text-[10px] tracking-wide text-muted-foreground leading-relaxed">
                  I consent to having Jay Rockwell Entertainment collect and store the information submitted in this form. Your data will only be used to respond to your inquiry.
                </span>
              </label>

              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground font-display text-sm tracking-[0.2em] uppercase px-8 py-4 border-2 border-primary hover:bg-transparent hover:text-primary transition-all duration-150 active:scale-[0.98]"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
