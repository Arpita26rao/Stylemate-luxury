import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export const CTA = () => (
  <section
    id="cta"
    data-testid="cta-section"
    className="bg-white py-24 sm:py-32 border-y border-[#E8E2F0]"
  >
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="relative bg-[#1A1523] overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.pexels.com/photos/9854885/pexels-photo-9854885.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1600"
            alt="Atelier"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1523] via-[#1A1523]/85 to-transparent" />

        <div className="relative px-8 sm:px-16 py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-[#C6B0E2]" />
              <span className="text-xs tracking-[0.3em] uppercase text-[#C6B0E2]">
                The Invitation
              </span>
            </div>
            <h2
              data-testid="cta-title"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05]"
            >
              Two minutes of brief.
              <br />
              <em className="italic text-[#C6B0E2]">A lifetime of looks.</em>
            </h2>
            <p
              data-testid="cta-description"
              className="mt-6 text-white/70 max-w-lg leading-relaxed"
            >
              The atelier opens in waves. Members receive a daily edit, unlimited stylist chats,
              and a private wardrobe that learns.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right space-y-4 lg:space-y-6">
            <Link
              data-testid="cta-primary-btn"
              to="/register"
              className="inline-flex items-center gap-3 bg-white text-[#1A1523] px-8 py-5 text-xs uppercase tracking-[0.25em] hover:bg-[#C6B0E2] transition-colors duration-500"
            >
              Claim Your Atelier Seat
              <ArrowUpRight size={14} />
            </Link>
            <div className="lg:flex lg:justify-end">
              <Link
                data-testid="cta-secondary-btn"
                to="/login"
                className="inline-flex items-center gap-3 border border-white/30 text-white px-8 py-5 text-xs uppercase tracking-[0.25em] hover:border-white transition-colors duration-500"
              >
                Existing Member
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CTA;
