const steps = [
  {
    n: "01",
    title: "Tell us your story",
    body: "A short conversation about what you love, what you avoid, and what you've never tried but secretly wanted to. Two minutes — never a form.",
  },
  {
    n: "02",
    title: "We study your wardrobe",
    body: "Photograph your closet, link your orders, or simply describe it. StyleMate maps every piece into a private taste graph that only you can see.",
  },
  {
    n: "03",
    title: "Receive your edit",
    body: "Each morning, a quietly considered outfit appears — for the meeting, the dinner, the unexpected. Approve, swap, or save to your archive.",
  },
];

export const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      data-testid="how-it-works-section"
      className="py-24 sm:py-32 bg-[#FAF9FC]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-24">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-[#9D84B7]" />
              <span className="text-xs tracking-[0.3em] uppercase text-[#9D84B7] font-medium">
                The Process
              </span>
            </div>
            <h2
              data-testid="how-title"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#1A1523]"
            >
              Three quiet steps. <em className="italic text-[#7B5C9D]">A lifetime of looks.</em>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-20">
            {steps.map((s, idx) => (
              <div
                key={s.n}
                data-testid={`step-${s.n}`}
                className="relative grid grid-cols-12 gap-6 group"
              >
                <div className="col-span-12 sm:col-span-4 relative">
                  <span
                    className="font-serif text-[140px] sm:text-[180px] leading-none text-[#E8E2F0] block select-none"
                  >
                    {s.n}
                  </span>
                </div>
                <div className="col-span-12 sm:col-span-8 pt-4 sm:pt-12">
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#1A1523] leading-tight">
                    {s.title}
                  </h3>
                  <p className="mt-5 text-[#4A4553] leading-relaxed max-w-lg text-base sm:text-lg">
                    {s.body}
                  </p>
                  <div className="mt-8 h-px w-full bg-gradient-to-r from-[#9D84B7]/60 to-transparent" />
                </div>
                {idx !== steps.length - 1 && (
                  <div className="absolute -bottom-10 left-0 w-full" />
                )}
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-28 h-28 border border-[#9D84B7]/40" />
              <div className="relative overflow-hidden">
                <img
                  data-testid="how-image"
                  src="https://images.pexels.com/photos/20089367/pexels-photo-20089367.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720"
                  alt="StyleMate process"
                  className="w-full h-[560px] object-cover transition-transform duration-[1500ms] ease-out hover:scale-105"
                />
              </div>
              <div className="mt-8 border-t border-[#E8E2F0] pt-6">
                <div className="text-[10px] tracking-[0.3em] uppercase text-[#9D84B7] mb-2">
                  An Average Morning
                </div>
                <p className="font-serif italic text-xl text-[#1A1523] leading-snug">
                  &ldquo;She opens StyleMate before her coffee. By the time the kettle whistles, the day is dressed.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
