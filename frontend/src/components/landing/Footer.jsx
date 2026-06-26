import { useState } from "react";
import { Instagram, Twitter, Mail, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";

const cols = [
  {
    title: "Atelier",
    links: ["The Story", "Editorial", "Press", "Careers"],
  },
  {
    title: "Experience",
    links: ["Members", "Gifting", "Concierge", "Studios"],
  },
  {
    title: "Quiet Print",
    links: ["Privacy", "Terms", "Cookies", "Accessibility"],
  },
];

export const Footer = () => {
  const [email, setEmail] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    toast.success("Welcome to the salon", {
      description: "A letter is on its way.",
    });
    setEmail("");
  };

  return (
    <footer
      id="footer"
      data-testid="footer-section"
      className="bg-[#1A1523] text-white pt-24 sm:pt-32 pb-10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Newsletter */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-[#C6B0E2]" />
              <span className="text-xs tracking-[0.3em] uppercase text-[#C6B0E2] font-medium">
                The Letter
              </span>
            </div>
            <h3 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              A weekly note from <em className="italic text-[#C6B0E2]">the atelier.</em>
            </h3>
            <p className="mt-6 max-w-md text-white/60 leading-relaxed">
              Quiet musings on fabric, season, and the art of getting dressed.
              No noise, no sales — only the things we&rsquo;d whisper to a friend.
            </p>

            <form
              onSubmit={submit}
              data-testid="footer-newsletter-form"
              className="mt-10 flex items-center border-b border-white/30 focus-within:border-[#C6B0E2] transition-colors max-w-md"
            >
              <Mail size={16} className="text-white/50 mr-3" />
              <input
                data-testid="footer-newsletter-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-transparent py-4 text-sm tracking-wide text-white placeholder-white/40 focus:outline-none"
              />
              <button
                data-testid="footer-newsletter-submit"
                type="submit"
                className="text-xs uppercase tracking-[0.25em] text-white hover:text-[#C6B0E2] transition-colors flex items-center gap-2"
              >
                Subscribe <ArrowUpRight size={14} />
              </button>
            </form>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="text-[10px] tracking-[0.3em] uppercase text-[#C6B0E2] mb-6">
                  {c.title}
                </div>
                <ul className="space-y-4">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        data-testid={`footer-link-${l.toLowerCase().replace(/\s+/g, "-")}`}
                        className="text-sm text-white/70 hover:text-white transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Massive brand line */}
        <div className="mt-24 pt-12 border-t border-white/10">
          <div
            data-testid="footer-brand-wordmark"
            className="font-serif text-[18vw] sm:text-[14vw] lg:text-[180px] leading-none tracking-tighter text-white/95"
          >
            StyleMate<span className="italic text-[#C6B0E2]">.</span>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="text-xs tracking-[0.2em] uppercase text-white/50">
            © 2026 StyleMate Atelier · Composed in Paris & Tokyo
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#"
              data-testid="footer-social-instagram"
              className="w-10 h-10 border border-white/20 hover:border-[#C6B0E2] flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href="#"
              data-testid="footer-social-twitter"
              className="w-10 h-10 border border-white/20 hover:border-[#C6B0E2] flex items-center justify-center transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
