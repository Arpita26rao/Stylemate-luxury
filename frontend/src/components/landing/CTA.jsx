import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";

export const CTA = () => (
  <section id="cta" data-testid="cta-section" className="py-20 sm:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative bg-brand-gradient rounded-3xl overflow-hidden">
        {/* Decorative shapes */}
        <div className="absolute -top-16 -right-16 w-72 h-72 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-pink-300/30 rounded-full blur-2xl" />

        <div className="relative px-6 sm:px-12 lg:px-16 py-14 sm:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/20 backdrop-blur text-white rounded-full text-xs font-semibold mb-5">
            <Sparkles size={14} />
            Free during launch
          </div>
          <h2
            data-testid="cta-title"
            className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight max-w-3xl mx-auto"
          >
            Ready to look great every single day?
          </h2>
          <p
            data-testid="cta-description"
            className="mt-4 text-white/90 text-base sm:text-lg max-w-2xl mx-auto"
          >
            Sign up free — get your first AI-styled outfit in under 60 seconds.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              data-testid="cta-primary-btn"
              to="/register"
              className="inline-flex items-center justify-center gap-2 bg-white text-purple-700 font-semibold text-base px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <Sparkles size={18} />
              Generate Your First Outfit
              <ArrowRight size={18} />
            </Link>
            <Link
              data-testid="cta-secondary-btn"
              to="/login"
              className="inline-flex items-center justify-center gap-2 bg-white/15 backdrop-blur border-2 border-white/40 text-white font-semibold text-base px-8 py-4 rounded-full hover:bg-white/25 transition-all"
            >
              I&rsquo;m already a member
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CTA;
