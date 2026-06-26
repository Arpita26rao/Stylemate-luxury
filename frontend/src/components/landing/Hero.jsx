import { Sparkles, ArrowRight, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const QUICK_CHIPS = [
  { label: "Date", emoji: "❤️" },
  { label: "Office", emoji: "💼" },
  { label: "Wedding", emoji: "👰" },
  { label: "Party", emoji: "🎉" },
  { label: "College", emoji: "🎓" },
  { label: "Travel", emoji: "✈️" },
  { label: "Festival", emoji: "🪔" },
  { label: "Gym", emoji: "💪" },
  { label: "Casual", emoji: "👕" },
];

export const Hero = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const goGenerate = (occasion) => {
    const dest = user ? "/stylist" : "/register";
    navigate(dest, { state: { occasion } });
  };

  return (
    <section
      data-testid="hero-section"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 overflow-hidden"
    >
      {/* Decorative gradient blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-200 rounded-full opacity-40 blur-3xl pointer-events-none" />
      <div className="absolute -top-12 right-0 w-96 h-96 bg-pink-200 rounded-full opacity-40 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Copy */}
          <div className="lg:col-span-7 text-center lg:text-left animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-xs sm:text-sm font-medium mb-6">
              <Sparkles size={14} />
              India&rsquo;s smartest AI fashion stylist
            </div>

            <h1
              data-testid="hero-title"
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-gray-900 leading-[1.1] tracking-tight"
            >
              Find Your Perfect Outfit{" "}
              <span className="text-brand-gradient">with AI</span>
            </h1>

            <p
              data-testid="hero-description"
              className="mt-5 text-base sm:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0"
            >
              Get personalized outfit recommendations based on occasion, weather, body type, skin tone and budget.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <button
                data-testid="hero-cta-primary"
                onClick={() => goGenerate()}
                className="inline-flex items-center justify-center gap-2 bg-brand-gradient text-white font-semibold text-base px-8 py-4 rounded-full shadow-lg shadow-purple-200 hover:shadow-xl hover:shadow-purple-300 hover:-translate-y-0.5 transition-all"
              >
                <Sparkles size={18} />
                Generate Outfit
                <ArrowRight size={18} />
              </button>
              <button
                data-testid="hero-cta-secondary"
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 font-semibold text-base px-8 py-4 rounded-full border-2 border-purple-100 hover:border-purple-300 hover:bg-purple-50 transition-all"
              >
                How it works
              </button>
            </div>

            {/* Quick occasion chips */}
            <div className="mt-10">
              <div className="text-xs sm:text-sm text-gray-500 mb-3 font-medium">
                Quick picks — what&rsquo;s the occasion?
              </div>
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start" data-testid="hero-quick-chips">
                {QUICK_CHIPS.map((c) => (
                  <button
                    key={c.label}
                    data-testid={`hero-chip-${c.label.toLowerCase()}`}
                    onClick={() => goGenerate(c.label)}
                    className="inline-flex items-center gap-2 bg-white border-2 border-purple-100 hover:border-purple-400 hover:bg-purple-50 px-4 py-2 rounded-full text-sm font-medium text-gray-700 transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-purple-100"
                  >
                    <span>{c.emoji}</span>
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Social proof */}
            <div className="mt-10 flex items-center gap-6 justify-center lg:justify-start">
              <div className="flex -space-x-3">
                {[
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop",
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop",
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop",
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop",
                ].map((u, i) => (
                  <img key={i} src={u} alt="" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <div className="text-xs sm:text-sm text-gray-600 mt-1">
                  <span className="font-semibold text-gray-900">50,000+</span> outfits styled this month
                </div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="lg:col-span-5 relative animate-fade-up animate-delay-200">
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-purple-200">
                <img
                  data-testid="hero-image"
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80"
                  alt="StyleMate AI fashion"
                  className="w-full h-[420px] sm:h-[520px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/30 via-transparent to-transparent" />
              </div>

              {/* Floating cards */}
              <div className="hidden sm:block absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl shadow-purple-200 px-5 py-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-400 to-pink-500 flex items-center justify-center text-xl">
                    ✨
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">Outfit Ready!</div>
                    <div className="text-xs text-gray-500">94% match score</div>
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl shadow-purple-200 px-5 py-4 items-center gap-3 animate-float" style={{ animationDelay: "1s" }}>
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                  <Sparkles size={18} className="text-purple-600" />
                </div>
                <div>
                  <div className="font-semibold text-sm text-gray-900">AI Stylist</div>
                  <div className="text-xs text-gray-500">Powered by Gemini</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
