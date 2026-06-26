import { ArrowUpRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export const Hero = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const handlePrimary = () => navigate(user ? "/dashboard" : "/register");
  const handleSecondary = () => {
    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      data-testid="hero-section"
      className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#FAF9FC] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          {/* Copy */}
          <div className="lg:col-span-7 relative z-10 animate-fade-up">
            <div className="flex items-center gap-3 mb-8">
              <span className="h-px w-12 bg-[#9D84B7]" />
              <span
                data-testid="hero-overline"
                className="text-xs tracking-[0.3em] uppercase text-[#9D84B7] font-medium"
              >
                Atelier · Volume 01
              </span>
            </div>
            <h1
              data-testid="hero-title"
              className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[88px] leading-[0.95] tracking-tight text-[#1A1523]"
            >
              Your private
              <br />
              <em className="italic font-normal text-[#7B5C9D]">styliste</em>,
              <br />
              quietly intelligent.
            </h1>

            <p
              data-testid="hero-description"
              className="mt-10 max-w-xl text-base sm:text-lg leading-relaxed text-[#4A4553]"
            >
              StyleMate composes wardrobes the way a couturier sketches a
              collection — considered, personal, and unmistakably yours. AI
              that listens to your taste, your closet, and the room you walk
              into.
            </p>

            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <button
                data-testid="hero-cta-primary"
                onClick={handlePrimary}
                className="group inline-flex items-center justify-center gap-3 bg-[#1A1523] text-white px-8 py-5 text-xs uppercase tracking-[0.25em] hover:bg-[#7B5C9D] transition-colors duration-500"
              >
                Begin Your Fitting
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
              <button
                data-testid="hero-cta-secondary"
                onClick={handleSecondary}
                className="inline-flex items-center justify-center gap-3 bg-transparent text-[#1A1523] border border-[#1A1523]/20 px-8 py-5 text-xs uppercase tracking-[0.25em] hover:border-[#1A1523] transition-colors duration-500"
              >
                <Sparkles size={14} />
                See How It Works
              </button>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-8 max-w-md">
              {[
                { value: "240k", label: "Looks composed" },
                { value: "98%", label: "Style match" },
                { value: "32", label: "Editor picks" },
              ].map((s) => (
                <div key={s.label} data-testid={`hero-stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`}>
                  <div className="font-serif text-3xl text-[#1A1523]">
                    {s.value}
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-[0.15em] text-[#4A4553]">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="lg:col-span-5 relative animate-fade-up animate-delay-200">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 border border-[#9D84B7]/40" />
              <div className="relative overflow-hidden">
                <img
                  data-testid="hero-image"
                  src="https://images.pexels.com/photos/1066171/pexels-photo-1066171.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720"
                  alt="StyleMate model editorial"
                  className="w-full h-[520px] lg:h-[640px] object-cover transition-transform duration-[1500ms] ease-out hover:scale-[1.04]"
                />
              </div>
              <div className="absolute -bottom-8 -right-4 bg-white px-6 py-5 border border-[#E8E2F0] max-w-[230px]">
                <div className="text-[10px] tracking-[0.25em] uppercase text-[#9D84B7] mb-2">
                  Today&rsquo;s Edit
                </div>
                <div className="font-serif text-base text-[#1A1523] leading-snug">
                  Cashmere, oxblood, and a touch of rain.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee trust row */}
        <div className="mt-28 pt-10 border-t border-[#E8E2F0] flex flex-wrap items-center justify-between gap-y-6 gap-x-10">
          <span className="text-xs uppercase tracking-[0.3em] text-[#9D84B7]">
            As whispered about in
          </span>
          {["VOGUE", "L'OFFICIEL", "ELLE", "Harper's", "WSJ. Style"].map(
            (b) => (
              <span
                key={b}
                data-testid={`hero-press-${b.toLowerCase().replace(/[^a-z]/g, "")}`}
                className="font-serif text-lg sm:text-xl tracking-wide text-[#1A1523]/70"
              >
                {b}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
