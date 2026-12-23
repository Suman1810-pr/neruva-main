"use client";

import { Droplet, ShieldCheck, Truck, Handshake, Phone, ArrowRight } from "lucide-react";
import ContactModal from "./ContactModal";

const features = [
  { icon: ShieldCheck, label: "Premium\nQuality" },
  { icon: Truck, label: "Timely\nDelivery" },
  { icon: Handshake, label: "Reliable\nPartnerships" },
];

export default function PureWaterBanner() {
  return (
    <section className="w-full ">
      <div className="relative mx-auto  overflow-hidden  bg-gradient-to-r from-[#0B2540] via-[#0E2E52] to-[#123A63] shadow-[0_20px_50px_-15px_rgba(11,37,64,0.5)]">
        {/* decorative water splash - bottom right */}
        <div className="pointer-events-none absolute -bottom-6 -right-6 h-40 w-56 opacity-70">
          <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
            <path
              d="M20 160C60 120 40 90 90 100C140 110 130 60 180 70C210 76 220 100 220 130V160H20Z"
              fill="url(#splashGradient)"
            />
            <circle cx="195" cy="55" r="4" fill="#ffffff" fillOpacity="0.5" />
            <circle cx="180" cy="35" r="2.5" fill="#ffffff" fillOpacity="0.4" />
            <circle cx="205" cy="80" r="3" fill="#ffffff" fillOpacity="0.4" />
            <defs>
              <linearGradient id="splashGradient" x1="20" y1="70" x2="220" y2="160" gradientUnits="userSpaceOnUse">
                <stop stopColor="#5BA8F5" stopOpacity="0.6" />
                <stop offset="1" stopColor="#5BA8F5" stopOpacity="0.15" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative z-10 flex flex-col items-stretch gap-8 px-8 py-10 lg:flex-row lg:items-center lg:gap-10 lg:px-12 lg:py-8">
          {/* Left - heading */}
          <div className="flex items-center gap-5 lg:pr-8">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5">
              <Droplet className="h-7 w-7 fill-white text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                Pure Water. <span className="text-[#5BA8F5]">Trusted Every Day.</span>
              </h3>
              <p className="mt-2 text-[14px] text-white/60">
                Choose Neruva Beverages for purity, quality and reliability.
              </p>
            </div>
          </div>

          {/* Middle - features */}
          <div className="flex items-center justify-center gap-6 border-y border-white/10 py-6 lg:border-x lg:border-y-0 lg:px-10 lg:py-0">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isLast = index === features.length - 1;
              return (
                <div
                  key={feature.label}
                  className={`flex flex-1 flex-col items-center gap-2 text-center ${
                    isLast ? "" : "border-r border-white/10 pr-6"
                  }`}
                >
                  <Icon className="h-7 w-7 text-white" strokeWidth={1.5} />
                  <span className="whitespace-pre-line text-[13px] font-bold leading-tight text-white">
                    {feature.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Right - phone + CTA */}
          <div className="flex flex-col items-center gap-4 sm:flex-row lg:pl-8">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-3 text-white"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25">
                <Phone className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <span className="whitespace-nowrap text-lg font-bold">
                +91 98765 43210
              </span>
            </a>

            <ContactModal
              trigger={
                <button className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#DCEEFB] px-6 py-3.5 text-sm font-bold text-[#0B2540] transition hover:bg-white sm:w-auto">
                  Get in Touch
                  <ArrowRight className="h-4 w-4" />
                </button>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}