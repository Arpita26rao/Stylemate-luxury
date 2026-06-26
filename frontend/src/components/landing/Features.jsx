import { Calendar, Cloud, User, Palette, Wallet, Shirt } from "lucide-react";

const FEATURES = [
  {
    icon: Calendar,
    emoji: "🎉",
    title: "Occasion-based",
    body: "From college to weddings — 17 occasions covered with the right vibe for each.",
    bg: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    icon: Cloud,
    emoji: "☀️",
    title: "Weather-smart",
    body: "Summer linens, winter layers, rainy-day picks. Dressed for the day, not last week.",
    bg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    icon: User,
    emoji: "👤",
    title: "Body type fit",
    body: "8 body types supported. Silhouettes that flatter your shape, never fight it.",
    bg: "bg-pink-100",
    iconColor: "text-pink-600",
  },
  {
    icon: Palette,
    emoji: "🎨",
    title: "Skin tone matched",
    body: "Colors that come alive on you — picked for your undertone and the season.",
    bg: "bg-amber-100",
    iconColor: "text-amber-600",
  },
  {
    icon: Wallet,
    emoji: "💰",
    title: "Budget-aware",
    body: "Tell us your budget in ₹ — we dress you within it. No surprises.",
    bg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
  {
    icon: Shirt,
    emoji: "👗",
    title: "Your wardrobe",
    body: "Upload what you own. We mix and match outfits from your own closet.",
    bg: "bg-rose-100",
    iconColor: "text-rose-600",
  },
];

export const Features = () => (
  <section id="features" data-testid="features-section" className="py-20 sm:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-pink-100 text-pink-700 rounded-full text-xs font-semibold mb-4">
          What you get
        </div>
        <h2
          data-testid="features-title"
          className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-gray-900 leading-tight"
        >
          Styled for{" "}
          <span className="text-brand-gradient">every you</span>.
        </h2>
        <p data-testid="features-subtitle" className="mt-4 text-base sm:text-lg text-gray-600">
          Tell us the basics, get a complete outfit in seconds — including shoes, accessories and styling tips.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
        {FEATURES.map((f, i) => (
          <div
            key={f.title}
            data-testid={`feature-card-${f.title.toLowerCase().replace(/\s+/g, "-")}`}
            className="card-hover bg-white border border-purple-100 rounded-2xl p-6 sm:p-7 group"
            style={{ animation: `fadeUp 0.6s ${i * 80}ms both` }}
          >
            <div className={`relative w-14 h-14 rounded-2xl ${f.bg} flex items-center justify-center mb-5`}>
              <f.icon size={22} className={f.iconColor} />
              <span className="absolute -top-2 -right-2 text-xl">{f.emoji}</span>
            </div>
            <h3 className="font-display font-semibold text-lg sm:text-xl text-gray-900">
              {f.title}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">
              {f.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
