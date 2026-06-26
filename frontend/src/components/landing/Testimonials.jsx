import { Star, Quote } from "lucide-react";

const REVIEWS = [
  {
    name: "Priya Sharma",
    role: "Marketing Manager · Bengaluru",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    rating: 5,
    quote: "Used StyleMate for my engagement party — the lehenga + jewellery combo it suggested was spot on. My mom asked who my stylist was!",
  },
  {
    name: "Rohan Mehta",
    role: "Software Engineer · Mumbai",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    rating: 5,
    quote: "Used to spend 30 minutes every morning picking clothes. Now I just open StyleMate, pick 'Office', and have a fit in 20 seconds.",
  },
  {
    name: "Ananya Iyer",
    role: "College Student · Pune",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    rating: 5,
    quote: "Honestly didn't think AI could understand Indian occasions like haldi and sangeet. Surprised me — the suggestions are very desi-aware.",
  },
];

export const Testimonials = () => (
  <section id="testimonials" data-testid="testimonials-section" className="py-20 sm:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold mb-4">
          Real reviews
        </div>
        <h2
          data-testid="testimonials-title"
          className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-gray-900 leading-tight"
        >
          Loved by{" "}
          <span className="text-brand-gradient">50,000+ Indians</span>
        </h2>
        <p className="mt-4 text-base sm:text-lg text-gray-600">
          From metros to small towns — outfits that work for real Indian wardrobes and occasions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
        {REVIEWS.map((r, i) => (
          <div
            key={r.name}
            data-testid={`review-${i}`}
            className="card-hover bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 sm:p-7 border border-purple-100 relative"
            style={{ animation: `fadeUp 0.6s ${i * 120}ms both` }}
          >
            <Quote size={28} className="text-purple-300 absolute top-5 right-5" />

            <div className="flex items-center gap-3 mb-4">
              <img
                data-testid={`review-${i}-image`}
                src={r.image}
                alt={r.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
              />
              <div>
                <div data-testid={`review-${i}-name`} className="font-display font-semibold text-gray-900">
                  {r.name}
                </div>
                <div className="text-xs text-gray-500">{r.role}</div>
              </div>
            </div>

            <div className="flex items-center gap-0.5 mb-3 text-amber-500">
              {[...Array(r.rating)].map((_, j) => (
                <Star key={j} size={14} fill="currentColor" />
              ))}
            </div>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              &ldquo;{r.quote}&rdquo;
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
