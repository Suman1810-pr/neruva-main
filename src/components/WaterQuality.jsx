"use client";

const STATS = [
  {
    number: "01",
    label: "PURITY",
    value: "100%",
    note: "Pure & Safe Water",
  },
  {
    number: "02",
    label: "PH LEVEL",
    value: "7.0 – 8.0",
    note: "Balanced",
  },
  {
    number: "03",
    label: "MINERAL CONTENT",
    value: "Balanced",
    note: "Essential Minerals",
  },
  {
    number: "04",
    label: "LAB CERTIFIED",
    value: "Yes",
    note: "Tested & Verified",
  },
];

export default function WaterQuality() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-16">
      {/* full-height background image, behind everything */}
      <div
  className="absolute inset-0"
  style={{
    backgroundImage: "url(/quality.png)",
    backgroundSize: "cover",
    backgroundPosition: "center 80%", // pulls focus down toward the wave
    backgroundRepeat: "no-repeat",
  }}
/>  

      {/* content sits above the image */}
      <div className="relative z-10 mx-auto max-w-[1536px] px-8 lg:px-14">
        {/* ================= HEADER ================= */}
        <div className="mx-auto max-w-2xl text-center">
          

          <h2 className="mt-4 text-[clamp(1.8rem,4vw,3rem)] font-extrabold tracking-[0.15em] text-[#0B2540]">
            PURITY, PROVEN.
          </h2>

          <span className="mx-auto mt-5 block h-[3px] w-14 bg-[#1D5FD6]" />

          <p className="mt-6 text-[16px] text-[#5B7186]">
            Every batch tested. Every number verified.
          </p>
        </div>

        {/* ================= STAT ROW ================= */}
        <div className="mt-16 mb-28 grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:gap-y-0">
          {STATS.map((stat, i) => (
            <StatColumn
              key={stat.number}
              stat={stat}
              isLast={i === STATS.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Stat column ---------------- */
function StatColumn({ stat, isLast }) {
  return (
    <div
      className={`flex flex-col items-center border-[#0B2540]/12 px-4 text-center lg:border-r ${
        isLast ? "lg:border-r-0" : ""
      }`}
    >
      <span className="font-serif text-[2.6rem] leading-none text-[#1D5FD6]">
        {stat.number}
      </span>

      <p className="mt-4 text-[12px] font-bold tracking-[0.15em] text-[#0B2540]">
        {stat.label}
      </p>

      <p className="mt-2 text-[22px] font-bold text-[#0B2540]">
        {stat.value}
      </p>

      <p className="mt-1 text-[13px] text-[#5B7186]">{stat.note}</p>
    </div>
  );
}