"use client";

import { Droplet, MapPin } from "lucide-react";
import India from "@svg-maps/india";

// State IDs from @svg-maps/india that you want highlighted
const servedStateIds = ["gj", "rj", "mh", "mp"];

const servedStatesList = ["Gujarat", "Rajasthan", "Maharashtra", "Madhya Pradesh"];

export default function ServingStates() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#EAF3FB] via-[#F5FAFE] to-[#EAF3FB] py-16">
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2 md:px-12">
        {/* Map */}
        <div className="mx-auto w-full max-w-md">
          <svg
            viewBox={India.viewBox}
            className="h-auto w-full"
            role="img"
            aria-label="Map of India showing states served by Neruva"
          >
            {India.locations.map((location) => {
              const isServed = servedStateIds.includes(location.id);
              return (
                <path
                  key={location.id}
                  d={location.path}
                  fill={isServed ? "#5B9BEA" : "#DBEAFE"}
                  stroke="#ffffff"
                  strokeWidth={1}
                  className="transition-colors duration-200 hover:fill-[#4A8BE0]"
                >
                  <title>{location.name}</title>
                </path>
              );
            })}
          </svg>
        </div>

        {/* Sidebar list */}
        <div className="flex flex-col items-center md:items-start">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#1E7FE0]/40" />
            <span className="text-sm font-bold tracking-[0.2em] text-[#1E7FE0]">
              SERVING
            </span>
            <span className="h-px w-10 bg-[#1E7FE0]/40" />
          </div>

          <div className="w-full max-w-sm">
            {servedStatesList.map((state, index) => (
              <div
                key={state}
                className={`flex items-center gap-4 py-4 ${
                  index !== servedStatesList.length - 1
                    ? "border-b border-[#0B2540]/10"
                    : ""
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF3FB]">
                  <MapPin className="h-5 w-5 text-[#1E7FE0]" strokeWidth={1.75} />
                </div>
                <span className="text-lg font-bold text-[#0B2540]">
                  {state}
                </span>
              </div>
            ))}

            {/* trailing "..." row for more coming soon */}
            <div className="flex items-center gap-4 py-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF3FB]">
                <MapPin className="h-5 w-5 text-[#1E7FE0]" strokeWidth={1.75} />
              </div>
              <span className="text-lg font-bold text-[#0B2540]">...</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}