import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "Is StyleMate built for a specific gender or body type?",
    a: "No. We support every gender expression and eight body types — Slim, Petite, Athletic, Pear, Apple, Rectangle, Hourglass, and Plus Size. The AI tailors silhouette, drape, and proportion to you.",
  },
  {
    q: "Does it work for traditional and Indian occasions?",
    a: "Yes — weddings, festivals, traditional events, business meetings, beach holidays, and beyond. We support 17 occasion types and adapt budgets in INR.",
  },
  {
    q: "How does the AI know what suits my skin tone?",
    a: "StyleMate considers your skin undertone alongside the season's palette and the occasion's tone. It avoids generic 'cool/warm' rules — recommendations are nuanced and editorial.",
  },
  {
    q: "Can I use my own wardrobe?",
    a: "Yes. Upload pieces to your private wardrobe and StyleMate composes outfits from clothes you already own.",
  },
  {
    q: "How much does this cost?",
    a: "StyleMate is free during the atelier launch. Members will be invited to a paid concierge tier later — early members will lock in founders' pricing.",
  },
  {
    q: "Where do the recommendations come from?",
    a: "Each outfit is generated fresh for you by a fashion-tuned AI, then rendered on a model so you can see it before you wear it.",
  },
];

export const FAQ = () => {
  const [open, setOpen] = useState(0);
  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="py-24 sm:py-32 bg-[#FAF9FC]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-[#9D84B7]" />
              <span className="text-xs tracking-[0.3em] uppercase text-[#9D84B7]">
                Questions
              </span>
            </div>
            <h2
              data-testid="faq-title"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#1A1523]"
            >
              Things you might be <em className="italic text-[#7B5C9D]">wondering.</em>
            </h2>
          </div>
          <div className="lg:col-span-7">
            <div className="border-t border-[#E8E2F0]">
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div key={i} className="border-b border-[#E8E2F0]" data-testid={`faq-item-${i}`}>
                    <button
                      data-testid={`faq-toggle-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="w-full flex items-start justify-between gap-6 py-6 text-left group"
                    >
                      <span className="font-serif text-lg sm:text-xl text-[#1A1523] leading-snug">
                        {f.q}
                      </span>
                      <span className="text-[#9D84B7] mt-1 shrink-0 transition-colors group-hover:text-[#1A1523]">
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-500 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p
                          data-testid={`faq-answer-${i}`}
                          className="text-[#4A4553] leading-relaxed pb-6 pr-8 max-w-2xl"
                        >
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
