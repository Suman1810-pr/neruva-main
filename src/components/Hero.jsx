"use client";

import {
  FiPhone,
  FiArrowRight,
  FiDroplet,
  FiUsers,
  FiChevronRight,
} from "react-icons/fi";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";
import { SlDrop } from "react-icons/sl";
import { BsDroplet, BsShieldCheck, BsBuildings, BsTruck } from "react-icons/bs";
import PartnerCTA from "./PartnerCTA";
import ContactModal from "./ContactModal";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col overflow-hidden"
    >
      <PartnerCTA />

      {/* ===== DESKTOP (lg and up) — untouched ===== */}
      <div className="hidden lg:flex lg:flex-1 lg:flex-col">
        <DesktopHero />
      </div>

      {/* ===== MOBILE (below lg) — completely separate tree ===== */}
      <div className="lg:hidden">
        <MobileHero />
      </div>
    </section>
  );
}

/* =========================================================
   DESKTOP — exactly as before
========================================================= */
function DesktopHero() {
  return (
    <>
      <div className="relative flex flex-1 overflow-hidden pt-28">
        <div
          className="absolute inset-y-0 right-0 w-full"
          style={{
            backgroundImage: "url(/hero-bg.png)",
            backgroundSize: "cover",
            backgroundPosition: "right center",
            backgroundRepeat: "no-repeat",
          }}
        />

        <div className="relative z-20 mx-auto w-full max-w-[1536px] px-8 lg:px-14">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.3em] text-[#0B2540]">
              REFRESHING TODAY.
            </p>

            <h1 className="mt-4 font-serif text-[clamp(2.4rem,4.5vw,4rem)] leading-[1.05] tracking-tight text-[#0B2540]">
              Trusted for
              <br />
              <span className="text-[#9BC7EA]">Every Tomorrow.</span>
            </h1>

            <span className="mt-5 block h-[3px] w-14 bg-[#0B2540]" />

            <p className="mt-5 text-[15px] leading-relaxed text-[#5B7186]">
              Neruva Beverages manufactures a wide range of
              <br /> non-alcoholic beverages with advanced technology, <br />
              strict quality standards, and a commitment to <br />
              <span className="font-semibold text-[#0B2540]">
                purity, taste,
              </span>{" "}
              and{" "}
              <span className="font-semibold text-[#0B2540]">excellence.</span>
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#products"
                className="group flex items-center gap-3 rounded-[8px] bg-[#0B2540] px-5 py-3.5 text-[13px] font-semibold tracking-[0.1em] text-white transition-all duration-300 hover:bg-[#0F2E52] hover:shadow-lg hover:shadow-[#0B2540]/20"
              >
                <SlDrop size={16} />
                EXPLORE PRODUCTS
                <FiArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <ContactModal
                trigger={
                  <button
                    type="button"
                    className="group flex items-center gap-3 rounded-[8px] border border-[#0B2540]/15 bg-white px-5 py-3.5 text-[13px] font-semibold tracking-[0.1em] text-[#0B2540] transition-all duration-300 hover:border-[#0B2540]/30 hover:bg-[#0B2540]/[0.03]"
                  >
                    <HiOutlineBuildingOffice2 size={16} />
                    GET IN TOUCH
                    <FiArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                }
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 z-30">
        <div className="mx-auto max-w-[1536px] px-8 lg:px-14">
          <TrustBar />
        </div>
      </div>
    </>
  );
}

/* ---------- top-right floating panel (desktop only) ---------- */
// function PartnerCTA() {
//   return (
//     <a
//       href="#contact"
//       className="group fixed right-0 top-0 z-40 hidden items-center gap-4 rounded-bl-[2.25rem] bg-[#0B2540] px-8 py-5 shadow-[0_10px_30px_-8px_rgba(11,37,64,0.45)] transition-colors duration-300 hover:bg-[#0F2E52] lg:flex"
//     >
//       <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/35 text-white transition-transform duration-300 group-hover:-rotate-12">
//         <FiPhone size={18} />
//       </span>

//       <span className="flex flex-col leading-tight">
//         <span className="text-[10px] font-semibold tracking-[0.2em] text-[#9BC7EA]">
//           PARTNER WITH US
//         </span>
//         <span className="mt-1 flex items-center gap-1.5 text-lg font-bold text-white">
//           Let&rsquo;s Connect
//           <FiArrowRight
//             size={16}
//             className="translate-x-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
//           />
//         </span>
//         <span className="mt-1 h-px w-8 bg-white/40" />
//       </span>
//     </a>
//   );
// }

const TRUST_ITEMS = [
  {
    icon: BsDroplet,
    title: "PURE & SAFE",
    copy: "Purified and processed for complete safety.",
  },
  {
    icon: BsShieldCheck,
    title: "QUALITY ASSURED",
    copy: "Rigorous testing at every step.",
  },
  {
    icon: BsBuildings,
    title: "ADVANCED FACILITIES",
    copy: "Modern infrastructure for consistent quality.",
  },
  {
    icon: BsTruck,
    title: "WIDER REACH",
    copy: "Delivering freshness across domestic & international markets.",
  },
];

function TrustBar() {
  return (
    <div className="flex flex-col overflow-hidden rounded-[8px] bg-white shadow-[0_20px_50px_-15px_rgba(11,37,64,0.18)] lg:flex-row">
      <div className="grid flex-1 grid-cols-2 lg:grid-cols-4">
        {TRUST_ITEMS.map((item, i) => (
          <TrustItem
            key={item.title}
            item={item}
            isLast={i === TRUST_ITEMS.length - 1}
          />
        ))}
      </div>

      <div className="flex items-center gap-4 bg-[#0B2540] px-8 py-5 lg:w-[260px]">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
          <FiUsers size={20} />
        </span>
        <p className="text-[13px] font-bold uppercase leading-snug tracking-wide text-white">
          Building Refreshment.
          <br />
          Delivering Trust.
        </p>
      </div>
    </div>
  );
}

function TrustItem({ item, isLast }) {
  const Icon = item.icon;

  return (
    <div
      className={`group flex items-center gap-3 border-b border-[#0B2540]/8 px-5 py-4 transition-all duration-300  hover:bg-[#0B2540]/[0.03] sm:border-b-0 sm:border-r ${
        isLast ? "lg:border-r-0" : ""
      }`}
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EAF3FB] text-[#203246] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0B2540] group-hover:text-white">
        <Icon className="h-7 w-7" />
      </span>

      <div>
        <p className="text-[12px] font-bold tracking-wide text-[#0B2540] transition-colors duration-300 group-hover:text-[#0B2540]">
          {item.title}
        </p>
        <p className="mt-1 max-w-[160px] text-[12px] leading-snug text-[#5B7186]">
          {item.copy}
        </p>
        <span className="mt-2 block h-[2px] w-4 bg-[#0B2540]/30 transition-all duration-300 group-hover:w-8 group-hover:bg-[#0B2540]" />
      </div>
    </div>
  );
}

/* =========================================================
   MOBILE — fully separate, built around mobilehero-bg.png

   Image reading (853×1536, tall portrait, made for a phone screen):
   - top ~0–45% height: plain white/pale-blue, dot grid tucked in the
     top-left corner → this is the safe zone for the eyebrow/headline
   - a glass "ribbon" sweeps from top-right down to center-left,
     revealing the bottling-line photo underneath it, roughly 35–80%
     height, right-biased
   - small ring + squiggle accent sits just above the photo, upper-right
   - water splash graphic bottom-left, blending into a solid blue wash
     that fills the full width from ~80% height to the bottom — that
     blue wash is where the trust card sits
========================================================= */
function MobileHero() {
  return (
    <div
      className="relative flex min-h-screen w-full flex-col"
      style={{
        backgroundImage: "url(/mobilehero-bg.png)",
        backgroundSize: "cover",
        backgroundPosition: "center 450%",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* copy sits in the white zone at the top, over the dot grid */}
      <div className="relative z-20 px-6 pt-24">
        <div className="max-w-[78%]">
          <p className="text-[11px] font-semibold tracking-[0.3em] text-[#0B2540]">
            REFRESHING TODAY.
          </p>

          <h1 className="mt-3 font-serif text-[clamp(2rem,8.5vw,2.6rem)] leading-[1.05] tracking-tight text-[#0B2540]">
            Trusted for
            <br />
            <span className="text-[#9BC7EA]">Every Tomorrow.</span>
          </h1>

          <span className="mt-4 block h-[3px] w-12 bg-[#0B2540]" />

          <p className="mt-4 text-[13.5px] leading-relaxed text-[#5B7186]">
            Neruva Beverages manufactures a wide range of non-alcoholic
            beverages with advanced technology, strict quality standards, and a
            commitment to{" "}
            <span className="font-semibold text-[#0B2540]">purity, taste,</span>{" "}
            and{" "}
            <span className="font-semibold text-[#0B2540]">excellence.</span>
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href="#products"
              className="group flex items-center justify-center gap-3 rounded-[8px] bg-[#0B2540] px-5 py-3.5 text-[12.5px] font-semibold tracking-[0.1em] text-white transition-all duration-300 active:scale-[0.98]"
            >
              <SlDrop size={15} />
              EXPLORE PRODUCTS
              <FiArrowRight
                size={15}
                className="transition-transform duration-300 group-active:translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className="group flex items-center justify-center gap-3 rounded-[8px] border border-[#0B2540]/15 bg-white/90 px-5 py-3.5 text-[12.5px] font-semibold tracking-[0.1em] text-[#0B2540] backdrop-blur-sm transition-all duration-300 active:scale-[0.98]"
            >
              <HiOutlineBuildingOffice2 size={15} />
              GET IN TOUCH
              <FiArrowRight
                size={15}
                className="transition-transform duration-300 group-active:translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>

      {/* spacer so the trust card lands on the solid blue wash at the
          bottom of the image rather than over the bottling photo */}
      {/* <div className="relative z-20 px-4 pb-10">
        <MobileTrustBar />
      </div> */}

      <div className="flex-1" style={{ minHeight: "8vh" }} />
    </div>
  );
}

function MobileTrustBar() {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-15px_rgba(11,37,64,0.25)]">
      {TRUST_ITEMS.map((item, i) => (
        <MobileTrustItem
          key={item.title}
          item={item}
          isLast={i === TRUST_ITEMS.length - 1}
        />
      ))}

      <div className="m-3 mt-2 flex items-center gap-4 rounded-2xl bg-[#0B2540] px-5 py-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
          <FiUsers size={18} />
        </span>
        <p className="flex-1 text-[13px] font-bold uppercase leading-snug tracking-wide text-white">
          Building Refreshment.
          <br />
          Delivering Trust.
        </p>
        <FiChevronRight size={18} className="shrink-0 text-white/70" />
      </div>
    </div>
  );
}

function MobileTrustItem({ item, isLast }) {
  const Icon = item.icon;
  return (
    <div
      className={`group flex items-center gap-4 px-5 py-4 transition-colors duration-300 active:bg-[#0B2540]/[0.03] ${
        isLast ? "" : "border-b border-[#0B2540]/8"
      }`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF3FB] text-[#203246]">
        <Icon className="h-5 w-5" />
      </span>

      <div className="flex-1">
        <p className="text-[13px] font-bold tracking-wide text-[#0B2540]">
          {item.title}
        </p>
        <p className="mt-0.5 text-[12px] leading-snug text-[#5B7186]">
          {item.copy}
        </p>
      </div>

      <FiChevronRight size={18} className="shrink-0 text-[#5B7186]" />
    </div>
  );
}
