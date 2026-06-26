import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "Is StyleMate free to use?",
    a: "Yes! StyleMate is completely free during launch. Generate unlimited outfits, save them, and use the AI chat — all free.",
  },
  {
    q: "Does it understand Indian occasions like haldi, sangeet, or pujas?",
    a: "Absolutely. We cover 17 occasions including traditional Indian events — wedding, festival, traditional, business meeting, college, etc. Outfits respect the cultural vibe.",
  },
  {
    q: "Can I shop the recommended outfits?",
    a: "Yes — every outfit has a 'Buy Similar' button that opens search results on Myntra so you can shop the pieces immediately.",
  },
  {
    q: "What body types are supported?",
    a: "All 8: Slim, Petite, Athletic, Pear, Apple, Rectangle, Hourglass, and Plus Size. The AI picks silhouettes that flatter your shape.",
  },
  {
    q: "Does it work for men, women, and non-binary users?",
    a: "Yes. StyleMate supports all gender expressions and adapts the outfit, accessories, and styling tips accordingly.",
  },
  {
    q: "How accurate are the colour recommendations for my skin tone?",
    a: "Very accurate. We pick colours based on your undertone, the season, and the occasion — not generic warm/cool rules.",
  },
];

export const FAQ = () => {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" data-testid="faq-section" className="py-20 sm:py-24 bg-gradient-to-br from-purple-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold mb-4">
            Questions
          </div>
          <h2
            data-testid="faq-title"
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-gray-900 leading-tight"
          >
            Things you might be{" "}
            <span className="text-brand-gradient">wondering</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                data-testid={`faq-item-${i}`}
                className={`bg-white rounded-2xl border transition-all duration-300 ${
                  isOpen ? "border-purple-300 shadow-lg shadow-purple-100" : "border-purple-100"
                }`}
              >
                <button
                  data-testid={`faq-toggle-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
                >
                  <span className="font-display font-semibold text-base sm:text-lg text-gray-900">
                    {f.q}
                  </span>
                  <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? "bg-brand-gradient text-white" : "bg-purple-100 text-purple-600"}`}>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <div className={`grid transition-all duration-400 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p data-testid={`faq-answer-${i}`} className="px-5 sm:px-6 pb-5 text-gray-600 leading-relaxed text-sm sm:text-base">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
