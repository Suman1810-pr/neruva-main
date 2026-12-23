"use client";

import { useState } from "react";
import { Plus, ArrowUpRight } from "lucide-react";

const faqs = [
  {
    question: "What makes Neruva water different from other brands?",
    answer:
      "Neruva goes through a multi-stage purification process combined with carefully balanced mineral content, giving you water that's not just safe, but consistently pure and great-tasting in every bottle.",
  },
  {
    question: "How does Neruva ensure water quality and safety?",
    answer:
      "Every batch undergoes strict quality checks at our state-of-the-art, automated manufacturing facility, meeting international safety and hygiene standards before it ever reaches you.",
  },
  {
    question: "Do you supply to businesses like hotels and restaurants?",
    answer:
      "Yes. We work with hotels, restaurants, retail stores, corporate offices, hospitals, schools, event organizers, and distributors — with reliable, scheduled delivery built around your business needs.",
  },
  {
    question: "What areas does Neruva currently deliver to?",
    answer:
      "We currently serve Gujarat, Rajasthan, Maharashtra, and Madhya Pradesh, with our distribution network expanding steadily to new regions.",
  },
  {
    question: "How can I become a Neruva distributor or partner?",
    answer:
      "Reach out through our contact page with a few details about your business and location. Our team will get back to you to discuss partnership terms and next steps.",
  },
  {
    question: "What packaging sizes are available?",
    answer:
      "Neruva is available in a range of packaging sizes suited for individual consumers, offices, events, and bulk business supply. Contact us for the full catalog and pricing.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#F5FAFE] py-16">
      

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left - sticky heading column */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#1E7FE0]/40" />
              <span className="text-sm font-bold tracking-[0.2em] text-[#1E7FE0]">
                GOT QUESTIONS
              </span>
            </div>

            <h2 className="font-serif text-4xl leading-[1.15] text-[#0B2540] sm:text-5xl">
              Everything you
              <br />
              need to <span className="text-[#3B7DE8]">know.</span>
            </h2>

            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-slate-500">
              Answers about our water quality, delivery, and how we partner
              with businesses across India.
            </p>

            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#0B2540]"
            >
              <span className="border-b-2 border-[#1E7FE0] pb-1">
                Still have questions? Reach out
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#1E7FE0] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>

          {/* Right - question list */}
          <div className="flex flex-col">
            {faqs.map((faq, index) => {
              const isOpen = index === openIndex;
              const num = String(index + 1).padStart(2, "0");
              return (
                <div
                  key={faq.question}
                  className="border-b border-[#0B2540]/10 py-2 first:pt-0"
                >
                  <button
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start gap-5 py-5 text-left"
                  >
                    <span
                      className={`mt-1 font-serif text-lg transition-colors ${
                        isOpen ? "text-[#1E7FE0]" : "text-[#0B2540]/25"
                      }`}
                    >
                      {num}
                    </span>

                    <span
                      className={`flex-1 text-lg font-bold transition-colors sm:text-xl ${
                        isOpen ? "text-[#0B2540]" : "text-[#0B2540]/80"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <span
                      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-[#1E7FE0] bg-[#1E7FE0] text-white"
                          : "border-[#0B2540]/15 text-[#0B2540]/50"
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-xl border-l-2 border-[#1E7FE0]/30 py-1 pb-6 pl-[3.25rem] text-[15px] leading-relaxed text-slate-500">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}