import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    quote:
      "It is the first AI that has ever understood the difference between a dinner and a date. My wardrobe finally exhales.",
    name: "Iris Moreau",
    role: "Creative Director, Maison Lacour",
    image:
      "https://images.pexels.com/photos/21070581/pexels-photo-21070581.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720",
  },
  {
    quote:
      "StyleMate dresses me the way my grandmother used to — with intention, restraint, and a single, perfect surprise.",
    name: "Naoko Hayashi",
    role: "Editor-at-Large, ATELIER MAGAZINE",
    image:
      "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720",
  },
  {
    quote:
      "I stopped buying clothes I won't wear. The app simply… knew. It is the quietest luxury I own.",
    name: "Elena Vasquez",
    role: "Founder, Casa Vasquez",
    image:
      "https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720",
  },
];

export const Testimonials = () => {
  const [i, setI] = useState(0);
  const r = reviews[i];

  const prev = () => setI((i - 1 + reviews.length) % reviews.length);
  const next = () => setI((i + 1) % reviews.length);

  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="py-24 sm:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-[#9D84B7]" />
              <span className="text-xs tracking-[0.3em] uppercase text-[#9D84B7] font-medium">
                In Their Own Words
              </span>
            </div>
            <h2
              data-testid="testimonials-title"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#1A1523]"
            >
              Quietly worn. <em className="italic text-[#7B5C9D]">Loudly loved.</em>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border border-[#9D84B7]/40" />
              <div className="relative overflow-hidden">
                <img
                  key={r.image}
                  data-testid="testimonial-image"
                  src={r.image}
                  alt={r.name}
                  className="w-full h-[520px] object-cover grayscale animate-fade-up"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <div
              key={r.name}
              data-testid="testimonial-card"
              className="animate-fade-up"
            >
              <div className="font-serif italic text-[110px] leading-none text-[#9D84B7]/40 -mb-8">
                &ldquo;
              </div>
              <blockquote className="font-serif italic text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-[#1A1523]">
                {r.quote}
              </blockquote>
              <div className="mt-12 flex items-center gap-6">
                <div className="h-px w-16 bg-[#9D84B7]" />
                <div>
                  <div
                    data-testid="testimonial-name"
                    className="font-serif text-xl text-[#1A1523]"
                  >
                    {r.name}
                  </div>
                  <div className="mt-1 text-xs tracking-[0.2em] uppercase text-[#4A4553]">
                    {r.role}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 flex items-center gap-8">
              <div className="flex gap-3">
                <button
                  data-testid="testimonial-prev"
                  onClick={prev}
                  className="w-12 h-12 border border-[#E8E2F0] hover:border-[#1A1523] flex items-center justify-center transition-colors"
                  aria-label="Previous"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  data-testid="testimonial-next"
                  onClick={next}
                  className="w-12 h-12 border border-[#E8E2F0] hover:border-[#1A1523] flex items-center justify-center transition-colors"
                  aria-label="Next"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
              <div className="flex gap-2 items-center">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    data-testid={`testimonial-dot-${idx}`}
                    onClick={() => setI(idx)}
                    className={`h-px transition-all duration-500 ${
                      idx === i ? "w-12 bg-[#1A1523]" : "w-6 bg-[#E8E2F0]"
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>
              <span className="ml-auto text-xs tracking-[0.25em] uppercase text-[#4A4553]">
                {String(i + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
