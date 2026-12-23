"use client";

import {
  FiDroplet,
  FiShield,
  FiTruck,
  FiUsers,
} from "react-icons/fi";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";

const ITEMS = [
  {
    icon: FiDroplet,
    title: "PURE & SAFE",
    copy: "Purified and processed for complete safety.",
  },
  {
    icon: FiShield,
    title: "QUALITY ASSURED",
    copy: "Rigorous testing at every step.",
  },
  {
    icon: HiOutlineBuildingOffice2,
    title: "ADVANCED FACILITIES",
    copy: "Modern infrastructure for consistent quality.",
  },
  {
    icon: FiTruck,
    title: "WIDER REACH",
    copy: "Delivering freshness across domestic & international markets.",
  },
];

export default function TrustBar() {
  return (
    <div className="relative z-30 mx-auto -mt-16 max-w-[1536px] px-8 lg:px-14">
      <div className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-15px_rgba(11,37,64,0.18)] lg:flex-row">
        <div className="grid flex-1 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, i) => (
            <TrustItem
              key={item.title}
              item={item}
              isLast={i === ITEMS.length - 1}
            />
          ))}
        </div>

        <div className="flex items-center gap-4 bg-[#0B2540] px-8 py-8 lg:w-[280px]">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
            <FiUsers size={20} />
          </span>

          <p className="text-[15px] font-bold uppercase leading-snug tracking-wide text-white">
            Building Refreshment.
            <br />
            Delivering Trust.
          </p>
        </div>
      </div>
    </div>
  );
}

function TrustItem({ item, isLast }) {
  const Icon = item.icon;

  return (
    <div
      className={`group flex items-start gap-4 border-b border-[#0B2540]/8 px-7 py-7 transition-colors duration-300 hover:bg-[#0B2540]/[0.025] sm:border-b-0 sm:border-r ${
        isLast ? "lg:border-r-0" : ""
      }`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF3FB] text-[#0B2540] transition-transform duration-300 group-hover:scale-105">
        <Icon size={18} />
      </span>

      <div>
        <p className="text-[13px] font-bold tracking-wide text-[#0B2540]">
          {item.title}
        </p>

        <p className="mt-1.5 max-w-[170px] text-[13px] leading-snug text-[#5B7186]">
          {item.copy}
        </p>

        <span className="mt-2 block h-[2px] w-4 bg-[#0B2540]/30 transition-all duration-300 group-hover:w-8 group-hover:bg-[#0B2540]" />
      </div>
    </div>
  );
}