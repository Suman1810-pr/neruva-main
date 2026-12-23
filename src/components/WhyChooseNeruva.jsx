import Image from "next/image";
import { Droplet, ShieldCheck, Leaf, Factory, Truck, Users } from "lucide-react";

const features = [
  {
    icon: Droplet,
    title: "Advanced Purification",
    description:
      "Multi-stage purification removes impurities and ensures pure, safe and great-tasting water.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assured",
    description:
      "Every batch undergoes strict quality checks to meet international standards.",
  },
  {
    icon: Leaf,
    title: "Balanced Minerals",
    description:
      "Essential minerals are carefully balanced to support a healthy and active lifestyle.",
  },
  {
    icon: Factory,
    title: "State-of-the-Art Facility",
    description:
      "Hygienic, automated and modern manufacturing plant with world-class infrastructure.",
  },
  {
    icon: Truck,
    title: "Reliable Distribution",
    description:
      "Strong distribution network ensures timely delivery and product availability.",
  },
  {
    icon: Users,
    title: "Trusted by Thousands",
    description:
      "Chosen by families, businesses and partners who value quality and consistency.",
  },
];

export default function WhyChooseNeruva() {
  return (
    <section id="whyus" className="relative w-full overflow-hidden bg-[#F5FAFE]">
      {/* Full-bleed background */}
    

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 py-24 md:grid-cols-2 md:px-12 lg:px-20">
        {/* Left column */}
        <div className="flex flex-col justify-center">
          <div className="mb-4 flex items-center gap-3">
            <span className="text-sm font-bold tracking-[0.2em] text-[#1E7FE0]">
              WHY CHOOSE NERUVA
            </span>
          </div>

          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#1E7FE0]/40" />
            <Droplet className="h-4 w-4 fill-[#1E7FE0] text-[#1E7FE0]" />
            <span className="h-px w-10 bg-[#1E7FE0]/40" />
          </div>

          <h2 className="font-serif text-5xl leading-[1.1] text-[#0B2540] sm:text-6xl">
            Excellence in
            <br />
            <span className="text-[#4FA8F0]">Every Bottle.</span>
          </h2>

          <span className="mt-6 mb-6 h-[3px] w-14 bg-[#0B2540]" />

          <p className="max-w-md text-[15px] leading-relaxed text-slate-500">
            Neruva is committed to delivering premium packaged water through
            advanced technology, rigorous quality control, and complete care
            at every step.
          </p>

          <div className="relative  h-[380px] w-full ">
            <Image
              src="/watersplash.png"
              alt="Neruva Beverages bottle splashing in water"
              fill
              className="object-contain object-left  scale-[1.2]"
            />
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col justify-center">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isLast = index === features.length - 1;
            return (
              <div
                key={feature.title}
                className={`flex items-start gap-6 py-3 ${
                  isLast ? "" : "border-b border-[#0B2540]/10"
                }`}
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#EAF3FB]">
                  <Icon className="h-7 w-7 text-[#1E7FE0]" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="mb-1 text-lg font-bold text-[#0B2540]">
                    {feature.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-slate-500">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}