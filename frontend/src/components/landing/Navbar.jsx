import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { toast } from "sonner";

const links = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Journal", href: "#footer" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCta = () => {
    toast.success("You're on the list", {
      description: "We'll reach out when StyleMate opens to new members.",
    });
  };

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-white/80 border-b border-[#E8E2F0]/70"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between">
          <a
            href="#"
            data-testid="navbar-logo"
            className="flex items-baseline gap-2"
          >
            <span className="font-serif text-2xl tracking-tight text-[#1A1523]">
              StyleMate
            </span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] font-medium">
              AI · Atelier
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm tracking-wide text-[#4A4553] hover:text-[#1A1523] transition-colors duration-300"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button
              data-testid="navbar-signin-btn"
              onClick={handleCta}
              className="text-sm tracking-wide text-[#1A1523] hover:text-[#7B5C9D] transition-colors"
            >
              Sign in
            </button>
            <button
              data-testid="navbar-cta-btn"
              onClick={handleCta}
              className="bg-[#1A1523] text-white px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#7B5C9D] transition-colors duration-500"
            >
              Get Early Access
            </button>
          </div>

          <button
            data-testid="navbar-mobile-toggle"
            onClick={() => setOpen((s) => !s)}
            className="md:hidden text-[#1A1523]"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          data-testid="navbar-mobile-menu"
          className="md:hidden bg-white border-t border-[#E8E2F0]"
        >
          <div className="px-6 py-8 flex flex-col gap-6">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm tracking-wide text-[#1A1523]"
                data-testid={`mobile-nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {l.label}
              </a>
            ))}
            <div className="pt-4 border-t border-[#E8E2F0] flex flex-col gap-3">
              <button
                onClick={handleCta}
                className="text-sm text-left text-[#1A1523]"
                data-testid="mobile-signin-btn"
              >
                Sign in
              </button>
              <button
                onClick={handleCta}
                data-testid="mobile-cta-btn"
                className="bg-[#1A1523] text-white px-6 py-3 text-xs uppercase tracking-[0.2em]"
              >
                Get Early Access
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
