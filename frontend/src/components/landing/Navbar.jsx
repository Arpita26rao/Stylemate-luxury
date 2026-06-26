import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const links = [
  { label: "How it Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goSignIn = () => navigate("/login");
  const goCta = () => navigate(user ? "/dashboard" : "/register");

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-white/60 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-20 flex items-center justify-between">
          <Link to="/" data-testid="navbar-logo" className="flex items-center gap-2 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-gradient flex items-center justify-center shadow-md shadow-purple-200 group-hover:scale-105 transition-transform">
              <Sparkles size={18} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl sm:text-2xl text-gray-900">
              Style<span className="text-brand-gradient">Mate</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {!user && (
              <button
                data-testid="navbar-signin-btn"
                onClick={goSignIn}
                className="text-sm font-medium text-gray-700 hover:text-purple-600 px-4 py-2 transition-colors"
              >
                Sign in
              </button>
            )}
            <button
              data-testid="navbar-cta-btn"
              onClick={goCta}
              className="bg-brand-gradient text-white font-semibold px-5 py-2.5 rounded-full text-sm hover:shadow-lg hover:shadow-purple-300 transition-all hover:-translate-y-0.5"
            >
              {user ? "Open Dashboard" : "Try It Free"}
            </button>
          </div>

          <button
            data-testid="navbar-mobile-toggle"
            onClick={() => setOpen((s) => !s)}
            className="md:hidden p-2 rounded-lg text-gray-700"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div data-testid="navbar-mobile-menu" className="md:hidden bg-white border-t border-purple-100 shadow-lg">
          <div className="px-4 py-6 flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                data-testid={`mobile-nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm font-medium text-gray-700"
              >
                {l.label}
              </a>
            ))}
            <div className="pt-3 border-t border-purple-100 flex flex-col gap-3">
              {!user && (
                <button
                  data-testid="mobile-signin-btn"
                  onClick={() => { setOpen(false); goSignIn(); }}
                  className="text-sm font-medium text-gray-700 text-left"
                >
                  Sign in
                </button>
              )}
              <button
                data-testid="mobile-cta-btn"
                onClick={() => { setOpen(false); goCta(); }}
                className="bg-brand-gradient text-white font-semibold px-5 py-3 rounded-full text-sm shadow-md"
              >
                {user ? "Open Dashboard" : "Try It Free"}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
