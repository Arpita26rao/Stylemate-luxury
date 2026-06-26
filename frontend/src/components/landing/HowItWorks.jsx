import { MessageCircle, Sparkles, Heart } from "lucide-react";

const STEPS = [
  {
    n: "1",
    icon: MessageCircle,
    title: "Tell us about you",
    body: "Pick your occasion, weather, body type, skin tone, and budget. Takes 30 seconds — no boring forms.",
    color: "from-purple-500 to-purple-600",
    bg: "bg-purple-50",
  },
  {
    n: "2",
    icon: Sparkles,
    title: "AI generates your outfit",
    body: "Gemini AI composes a complete look — top, bottom, shoes, accessories — and renders a model wearing it.",
    color: "from-pink-500 to-pink-600",
    bg: "bg-pink-50",
  },
  {
    n: "3",
    icon: Heart,
    title: "Save & shop",
    body: "Love it? Save the look to your dashboard or tap 'Buy Similar' to shop the pieces from your favourite stores.",
    color: "from-rose-500 to-fuchsia-500",
    bg: "bg-rose-50",
  },
];

export const HowItWorks = () => (
  <section id="how-it-works" data-testid="how-it-works-section" className="py-20 sm:py-24 bg-gradient-to-br from-purple-50 to-pink-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white text-purple-700 rounded-full text-xs font-semibold mb-4 shadow-sm">
          How it works
        </div>
        <h2
          data-testid="how-title"
          className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-gray-900 leading-tight"
        >
          Three steps to your{" "}
          <span className="text-brand-gradient">perfect outfit</span>.
        </h2>
        <p className="mt-4 text-base sm:text-lg text-gray-600">
          From confused closet to camera-ready in under a minute.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 relative">
        {/* Connecting line */}
        <div className="hidden md:block absolute top-16 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-purple-300 via-pink-300 to-rose-300" />

        {STEPS.map((s, i) => (
          <div
            key={s.n}
            data-testid={`step-${s.n}`}
            className="relative bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:shadow-purple-200 transition-all duration-500 hover:-translate-y-1"
            style={{ animation: `fadeUp 0.6s ${i * 150}ms both` }}
          >
            <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 shadow-lg shadow-purple-200`}>
              <s.icon size={26} className="text-white" />
              <div className="absolute -top-2 -right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center text-xs font-bold text-purple-600 shadow-md">
                {s.n}
              </div>
            </div>
            <h3 className="font-display font-semibold text-xl sm:text-2xl text-gray-900">{s.title}</h3>
            <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
