import { Wand2, Shirt, Eye, Heart } from "lucide-react";

const items = [
  {
    icon: Wand2,
    title: "AI Styling",
    body: "A trained eye for silhouette, season, and mood. StyleMate proposes outfits that read as if a human stylist sketched them — never algorithmic.",
    accent: "Signature",
  },
  {
    icon: Shirt,
    title: "Virtual Try-On",
    body: "See yourself in the piece before it arrives. Photo-true rendering across body, light, and fabric drape.",
    accent: "Mirror",
  },
  {
    icon: Eye,
    title: "Closet Intelligence",
    body: "Upload your wardrobe once. StyleMate remembers every fabric, cut, and the way you really wear them.",
    accent: "Memory",
  },
  {
    icon: Heart,
    title: "Personal Taste",
    body: "Pull from your saved looks, your favorite ateliers, and the weather outside your window — refined to your taste over time.",
    accent: "Bespoke",
  },
];

export const Features = () => {
  return (
    <section
      id="features"
      data-testid="features-section"
      className="py-24 sm:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-[#9D84B7]" />
              <span className="text-xs tracking-[0.3em] uppercase text-[#9D84B7] font-medium">
                The Atelier
              </span>
            </div>
            <h2
              data-testid="features-title"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#1A1523]"
            >
              A studio in your pocket — <em className="italic text-[#7B5C9D]">never on autopilot.</em>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 self-end">
            <p
              data-testid="features-subtitle"
              className="text-base sm:text-lg leading-relaxed text-[#4A4553]"
            >
              Four quiet capabilities, woven into one experience. Each tuned to
              answer the only question that matters: <em>what should I wear?</em>
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Big editorial card */}
          <div
            data-testid="feature-card-hero"
            className="lg:col-span-8 relative overflow-hidden bg-[#FAF9FC] border border-[#E8E2F0] group"
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-10 md:p-14 flex flex-col justify-between min-h-[420px]">
                <div>
                  <span className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7]">
                    {items[0].accent}
                  </span>
                  <h3 className="mt-6 font-serif text-3xl sm:text-4xl text-[#1A1523] leading-tight">
                    {items[0].title}
                  </h3>
                  <p className="mt-5 text-[#4A4553] leading-relaxed max-w-md">
                    {items[0].body}
                  </p>
                </div>
                <div className="mt-10 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-[#1A1523]">
                  <span className="h-px w-8 bg-[#1A1523]" />
                  Trained on 14k editorials
                </div>
              </div>
              <div className="overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/9854885/pexels-photo-9854885.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720"
                  alt="AI Styling"
                  className="w-full h-full min-h-[300px] object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Smaller card */}
          <div
            data-testid="feature-card-tryon"
            className="lg:col-span-4 relative overflow-hidden bg-[#1A1523] text-white p-10 md:p-12 flex flex-col justify-between min-h-[420px]"
          >
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#C6B0E2]">
                {items[1].accent}
              </span>
              <h3 className="mt-6 font-serif text-3xl text-white leading-tight">
                {items[1].title}
              </h3>
              <p className="mt-5 text-white/70 leading-relaxed">
                {items[1].body}
              </p>
            </div>
            <div className="mt-10 inline-flex items-center justify-center w-14 h-14 border border-white/30">
              <Shirt size={20} className="text-white" />
            </div>
          </div>

          {/* Closet Intelligence */}
          <div
            data-testid="feature-card-closet"
            className="lg:col-span-5 bg-[#F3EDF7] p-10 md:p-12 border border-[#E8E2F0] min-h-[320px] flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#7B5C9D]">
                {items[2].accent}
              </span>
              <h3 className="mt-6 font-serif text-3xl text-[#1A1523]">
                {items[2].title}
              </h3>
              <p className="mt-5 text-[#4A4553] leading-relaxed max-w-md">
                {items[2].body}
              </p>
            </div>
            <Eye size={22} className="text-[#7B5C9D] mt-8" />
          </div>

          {/* Personal Taste */}
          <div
            data-testid="feature-card-taste"
            className="lg:col-span-7 bg-[#FAF9FC] p-10 md:p-12 border border-[#E8E2F0] min-h-[320px] flex flex-col justify-between"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-2">
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7]">
                  {items[3].accent}
                </span>
                <h3 className="mt-6 font-serif text-3xl text-[#1A1523]">
                  {items[3].title}
                </h3>
                <p className="mt-5 text-[#4A4553] leading-relaxed">
                  {items[3].body}
                </p>
              </div>
              <div className="md:col-span-1 flex md:justify-end">
                <div className="font-serif italic text-[80px] leading-none text-[#9D84B7]/40">
                  ‘‘
                </div>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-[#4A4553]">
              <Heart size={14} className="text-[#9D84B7]" />
              Learns quietly — never loudly
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
