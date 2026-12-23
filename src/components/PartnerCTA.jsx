"use client";

import { FiPhone, FiArrowRight } from "react-icons/fi";
import { useScrolled } from "./useScrolled";
import ContactModal from "./ContactModal";

export default function PartnerCTA() {
  const scrolled = useScrolled(40);

  return (
    <ContactModal
      trigger={
        <button
          type="button"
          className={`group fixed right-0 top-0 z-[90] hidden items-center gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex ${
            scrolled
              ? "bg-[#0B2540] px-8 py-2 shadow-[0_10px_30px_-8px_rgba(11,37,64,0.45)] hover:bg-[#0F2E52] rounded-bl-[1px]"
              : "bg-[#0B2540] px-8 py-5 shadow-[0_10px_30px_-8px_rgba(11,37,64,0.45)] hover:bg-[#0F2E52] rounded-bl-[2.25rem] "
          }`}
        >
          <span
            className={`flex shrink-0 items-center justify-center rounded-full border text-white transition-all duration-500 group-hover:-rotate-12 ${
              scrolled ? "h-9 w-9 border-white/35" : "h-11 w-11 border-white/40"
            }`}
          >
            <FiPhone size={scrolled ? 15 : 18} />
          </span>

          <span className="flex flex-col leading-tight">
            <span
              className={`font-semibold tracking-[0.2em] transition-all duration-500 ${
                scrolled ? "text-[10px] text-[#9BC7EA]" : "text-[9px] text-white/70"
              }`}
            >
              PARTNER WITH US
            </span>
            <span
              className={`mt-1 flex items-center gap-1.5 font-bold text-white transition-all duration-500 ${
                scrolled ? "text-lg" : "text-base"
              }`}
            >
              Let&rsquo;s Connect
              <FiArrowRight
                size={16}
                className="translate-x-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
              />
            </span>
            <span
              className={`mt-1 h-px transition-all duration-500 ${
                scrolled ? "w-8 bg-white/40" : "w-6 bg-white/30"
              }`}
            />
          </span>
        </button>
      }
    />
  );
}