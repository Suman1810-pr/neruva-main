"use client";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Filtration of physical particles",
    image: "/fp.png",
  },
  {
    number: "02",
    title: "Microbiological purification",
    image: "/bmf.png",
  },
  {
    number: "03",
    title: "Mineral stabilization",
    image: "/mf.png",
  },
  {
    number: "04",
    title: "Bottling and distribution",
    image: "/pd.png",
  },
];

export default function PurificationProcess() {
  return (
    <section  id="process" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1536px] px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          {/* ================= LEFT — text ================= */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#0B2540]" />
              <p className="text-xs font-semibold tracking-[0.3em] text-[#1D5FD6]">
                OUR PURIFICATION PROCESS
              </p>
            </div>

            <h2 className="mt-5 font-serif text-[clamp(2.4rem,4.5vw,4rem)]  leading-[1.05] tracking-tight text-[#0B2540]">
              The Science Behind
              <br />
              <span className="text-[#2B6FE0]">Every Drop.</span>
            </h2>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#5B7186]">
              A precise, multi-stage purification process that ensures
              unmatched purity, safety and great taste in every bottle of
              Neruva water.
            </p>

            <div className="relative mt-10 flex flex-col">
              <span className="absolute left-[19px] top-3 bottom-3 w-px bg-[#0B2540]/15" />

              {PROCESS_STEPS.map((step, i) => (
                <TextItem
                  key={step.number}
                  step={step}
                  isLast={i === PROCESS_STEPS.length - 1}
                />
              ))}
            </div>
          </div>

          {/* ================= RIGHT — image cards ================= */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {PROCESS_STEPS.map((step) => (
              <ImageCard key={step.number} step={step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Left text row ---------------- */
function TextItem({ step, isLast }) {
  return (
    <div className={`relative flex gap-4 py-4 ${isLast ? "" : "border-b border-[#0B2540]/8"}`}>
      <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF3FB] text-[12px] font-bold text-[#1D5FD6]">
        {step.number}
      </span>

      <span className="absolute left-[19px] top-[22px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#1D5FD6]" />

      <h3 className="pt-1.5 text-[16px] font-bold leading-snug text-[#0B2540]">
        {step.title}
      </h3>
    </div>
  );
}

/* ---------------- Right image card ---------------- */
function ImageCard({ step }) {
  return (
    <div className="group relative  overflow-hidden rounded-[16px] shadow-[0_15px_40px_-12px_rgba(11,37,64,0.25)]">
      <div
        className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
        style={{
          backgroundImage: `url(${step.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* bottom gradient so the label stays readable over any image */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B2540]/85 via-[#0B2540]/10 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-4">
        <span className="text-[11px] font-bold tracking-[0.15em] text-[#9BC7EA]">
          {step.number}
        </span>
        <p className="mt-1 text-[13px] font-semibold leading-snug text-white">
          {step.title}
        </p>
      </div>
    </div>
  );
}