"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, User, Droplet } from "lucide-react";

const testimonials = [
  {
    quote:
      "Neruva Beverages delivers consistent quality and timely supply. Our customers love the purity and taste.",
    name: "Vikram Patel",
    role: "DISTRIBUTOR",
    org: "Ahmedabad, Gujarat",
  },
  {
    quote:
      "We rely on Neruva for our entire chain of restaurants. Quality, packaging and service are always top-notch.",
    name: "Rohan Mehta",
    role: "OPERATIONS MANAGER",
    org: "Spice Route Restaurants",
  },
  {
    quote:
      "Pure, safe and reliable water supply is essential for our guests. Neruva has never disappointed us.",
    name: "Neha Singh",
    role: "HOTEL MANAGER",
    org: "The Grand Legacy Hotel",
  },
];

export default function PartnerTestimonials() {
  const [active, setActive] = useState(0);
  const count = testimonials.length;

  const goTo = (index) => setActive(((index % count) + count) % count);
  const prev = () => goTo(active - 1);
  const next = () => goTo(active + 1);

  // returns the testimonial at a relative offset from the active index
  const getByOffset = (offset) => testimonials[((active + offset) % count + count) % count];

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#EAF3FB] via-[#F5FAFE] to-[#DCEEFB] py-16">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Heading */}
        <div className="mb-16 flex flex-col items-center text-center">

          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#1E7FE0]/40" />
            <span className="text-sm font-bold tracking-[0.2em] text-[#1E7FE0]">
              TRUSTED BY PARTNERS
            </span>
            <span className="h-px w-10 bg-[#1E7FE0]/40" />
          </div>

          <h2 className="font-serif text-4xl leading-[1.1] text-[#0B2540] sm:text-5xl">
            What Our <span className="text-[#3B7DE8]">Partners Say</span>
          </h2>

          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-slate-500">
            Real feedback from the people and businesses who trust Neruva
            Beverages every day.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center justify-center">
          {/* Prev arrow */}
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="absolute left-0 z-20 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#0B2540] shadow-md transition hover:bg-[#EAF3FB] md:-left-4"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Cards */}
          <div className="flex w-full items-center justify-center gap-6 px-16">
            {/* Left (prev) card - hidden on small screens */}
            <TestimonialCard
              testimonial={getByOffset(-1)}
              size="small"
              className="hidden lg:flex"
            />

            {/* Center (active) card */}
            <TestimonialCard testimonial={getByOffset(0)} size="large" />

            {/* Right (next) card - hidden on small screens */}
            <TestimonialCard
              testimonial={getByOffset(1)}
              size="small"
              className="hidden lg:flex"
            />
          </div>

          {/* Next arrow */}
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="absolute right-0 z-20 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#0B2540] shadow-md transition hover:bg-[#EAF3FB] md:-right-4"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Pagination dots */}
        <div className="mt-12 flex items-center justify-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              className={`h-2 rounded-full transition-all ${
                index === active
                  ? "w-6 bg-[#1E5FB0]"
                  : "w-2 bg-[#B7D4F0]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial, size, className = "" }) {
  const isLarge = size === "large";

  return (
    <div
      className={`flex flex-col rounded-2xl bg-white shadow-lg ${
        isLarge
          ? "z-10 w-full max-w-sm px-8 py-10 sm:px-10"
          : "w-full max-w-xs px-7 py-8 opacity-90"
      } ${className}`}
    >
      <Quote
        className="mb-4 h-8 w-8 fill-[#1E7FE0] text-[#1E7FE0]"
        strokeWidth={0}
      />

      <p
        className={`mb-8 text-[#0B2540] ${
          isLarge ? "text-lg leading-relaxed" : "text-base leading-relaxed"
        }`}
      >
        {testimonial.quote}
      </p>

      <span className="mb-4 h-[2px] w-8 bg-[#1E7FE0]" />

      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EAF3FB]">
          <User className="h-6 w-6 text-[#1E5FB0]" strokeWidth={1.75} />
        </div>
        <div>
          <p className="font-bold text-[#0B2540]">{testimonial.name}</p>
          <p className="text-xs font-semibold tracking-wide text-slate-400">
            {testimonial.role}
          </p>
          <p className="text-sm text-slate-500">{testimonial.org}</p>
        </div>
      </div>
    </div>
  );
}