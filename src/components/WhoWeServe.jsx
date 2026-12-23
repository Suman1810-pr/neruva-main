import Image from "next/image";

const industries = [
  { icon: "/hotel.svg", label: "Hotels" },
{ icon: "/restaurent.svg", label: "Restaurants" },
{ icon: "/cart.svg", label: "Retail Stores" },
{ icon: "/office.svg", label: "Corporate Offices" },
{ icon: "/hospital.svg", label: "Hospitals" },
{ icon: "/church.svg", label: "Schools" },
{ icon: "/event.svg", label: "Events" },
{ icon: "/car.svg", label: "Distributors" },
];

export default function WhoWeServe() {
  return (
    <section id="serve" className="relative w-full overflow-hidden bg-gradient-to-b from-[#EAF3FB] via-[#F5FAFE] to-[#EAF3FB] py-24">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Heading */}
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="mb-4 text-sm font-bold tracking-[0.2em] text-[#1E7FE0]">
            WHO WE SERVE
          </span>

          <h2 className="font-serif text-4xl leading-[1.15] text-[#0B2540] sm:text-5xl">
            Trusted Across
            {" "}
            <span className="text-[#4FA8F0]">Every Industry.</span>
          </h2>


          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-slate-500">
            From bustling hotels to quiet classrooms, Neruva delivers
            consistent, high-quality water to every corner of the industries
            that keep people moving, working, and thriving.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-y-12 sm:grid-cols-4 sm:gap-x-10">
          {industries.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-5 flex h-28 w-28 items-center justify-center rounded-full bg-[#EAF3FB]">
                <Image
                  src={item.icon}
                  alt={item.label}
                  width={56}
                  height={56}
                  className="h-22 w-22 object-contain"
                />
              </div>
              <span className="mb-3 h-[2px] w-6 bg-[#1E7FE0]" />
              <h3 className="text-lg font-bold text-[#0B2540]">
                {item.label}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}