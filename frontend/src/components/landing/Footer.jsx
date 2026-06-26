import { Sparkles, Instagram, Twitter, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const COLS = [
  { title: "Product", links: ["AI Stylist", "Wardrobe", "Chat", "Dashboard"] },
  { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
  { title: "Legal", links: ["Privacy", "Terms", "Cookies"] },
];

export const Footer = () => (
  <footer id="footer" data-testid="footer-section" className="bg-gradient-to-br from-purple-50 via-white to-pink-50 pt-16 pb-8 border-t border-purple-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
        {/* Brand */}
        <div className="md:col-span-5">
          <Link to="/" data-testid="footer-logo" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center shadow-md shadow-purple-200">
              <Sparkles size={18} className="text-white" />
            </div>
            <span className="font-display font-bold text-2xl text-gray-900">
              Style<span className="text-brand-gradient">Mate</span>
            </span>
          </Link>
          <p className="mt-4 text-gray-600 text-sm sm:text-base max-w-md leading-relaxed">
            India&rsquo;s friendliest AI fashion assistant. Find your perfect outfit for any occasion in seconds.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <a href="#" data-testid="footer-social-instagram" aria-label="Instagram" className="w-10 h-10 rounded-full bg-white border border-purple-100 flex items-center justify-center text-gray-700 hover:bg-brand-gradient hover:text-white hover:border-transparent transition-all">
              <Instagram size={16} />
            </a>
            <a href="#" data-testid="footer-social-twitter" aria-label="Twitter" className="w-10 h-10 rounded-full bg-white border border-purple-100 flex items-center justify-center text-gray-700 hover:bg-brand-gradient hover:text-white hover:border-transparent transition-all">
              <Twitter size={16} />
            </a>
            <a href="#" data-testid="footer-social-email" aria-label="Email" className="w-10 h-10 rounded-full bg-white border border-purple-100 flex items-center justify-center text-gray-700 hover:bg-brand-gradient hover:text-white hover:border-transparent transition-all">
              <Mail size={16} />
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className="md:col-span-7 grid grid-cols-3 gap-6">
          {COLS.map((c) => (
            <div key={c.title}>
              <div className="font-display font-semibold text-gray-900 mb-4">
                {c.title}
              </div>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      data-testid={`footer-link-${l.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-sm text-gray-600 hover:text-purple-600 transition-colors"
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

      <div className="pt-6 border-t border-purple-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="text-sm text-gray-500">
          © 2026 StyleMate · Made with 💜 in India
        </div>
        <div className="text-sm text-gray-500">
          Powered by Gemini AI
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
