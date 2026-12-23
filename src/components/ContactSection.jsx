"use client";

import { useState } from "react";
import {
  Droplet,
  Phone,
  Mail,
  MapPin,
  Clock,
  User,
  Building2,
  Pencil,
  ArrowRight,
} from "lucide-react";

const contactDetails = [
  {
    icon: Phone,
    label: "PHONE",
    lines: ["+91 98765 43210"],
  },
  {
    icon: Mail,
    label: "EMAIL",
    lines: ["info@neruvabeverages.com"],
  },
  {
    icon: MapPin,
    label: "ADDRESS",
    lines: [
      "Neruva Beverages Pvt. Ltd.",
      "Survey No. 123, GIDC Industrial Area,",
      "Ankleshwar, Gujarat – 393002, India",
    ],
  },
 
];

const interestOptions = [
  "I'm Interested In",
  "Becoming a Distributor",
  "Bulk / Business Supply",
  "Hotel & Hospitality Supply",
  "General Inquiry",
  "Other",
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "",
    message: "",
  });

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: wire up to your API route / email service
    console.log("Contact form submitted:", form);
  };

  return (
    <section id="contact" className="relative w-full overflow-hidden bg-gradient-to-b from-[#EAF3FB] via-[#F5FAFE] to-[#DCEEFB] py-24">
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 md:grid-cols-2 md:px-12 lg:px-0">
        {/* Left column - info */}
        <div className="flex flex-col justify-center">
          

          <span className="mb-4 text-sm font-bold tracking-[0.2em] text-[#1E7FE0]">
            LET&apos;S CONNECT
          </span>

          <h2 className="font-serif text-5xl leading-[1.1] text-[#0B2540] sm:text-6xl">
            We&apos;re Here to
            <br />
            <span className="text-[#3B7DE8]">Help You</span>
          </h2>

          <span className="mt-6 mb-6 h-[3px] w-14 bg-[#0B2540]" />

          <p className="mb-10 max-w-md text-[15px] leading-relaxed text-slate-500">
            Have a question, need more information, or want to become a
            distributor? Get in touch with us today.
          </p>

          <div className="flex flex-col">
            {contactDetails.map((item, index) => {
              const Icon = item.icon;
              const isLast = index === contactDetails.length - 1;
              return (
                <div
                  key={item.label}
                  className={`flex items-start gap-4 py-5 ${
                    isLast ? "" : "border-b border-[#0B2540]/10"
                  }`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EAF3FB]">
                    <Icon className="h-5 w-5 text-[#1E7FE0]" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="mb-1 text-xs font-bold tracking-[0.15em] text-[#1E7FE0]">
                      {item.label}
                    </p>
                    {item.lines.map((line) => (
                      <p key={line} className="text-[15px] text-[#0B2540]">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column - form */}
        <div className="rounded-3xl bg-white p-8 shadow-xl sm:p-10">
          <h3 className="font-serif text-3xl text-[#0B2540] sm:text-4xl">
            Send Us a <span className="text-[#3B7DE8]">Message</span>
          </h3>
          <span className="mt-4 mb-8 block h-[3px] w-10 bg-[#1E7FE0]" />

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl border border-[#0B2540]/15 px-4 py-3.5 focus-within:border-[#1E7FE0]">
                <User className="h-5 w-5 shrink-0 text-slate-400" />
                <input
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange("name")}
                  required
                  className="w-full bg-transparent text-[15px] text-[#0B2540] outline-none placeholder:text-slate-400"
                />
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[#0B2540]/15 px-4 py-3.5 focus-within:border-[#1E7FE0]">
                <Phone className="h-5 w-5 shrink-0 text-slate-400" />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange("phone")}
                  className="w-full bg-transparent text-[15px] text-[#0B2540] outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#0B2540]/15 px-4 py-3.5 focus-within:border-[#1E7FE0]">
              <Mail className="h-5 w-5 shrink-0 text-slate-400" />
              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange("email")}
                required
                className="w-full bg-transparent text-[15px] text-[#0B2540] outline-none placeholder:text-slate-400"
              />
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#0B2540]/15 px-4 py-3.5 focus-within:border-[#1E7FE0]">
              <Building2 className="h-5 w-5 shrink-0 text-slate-400" />
              <select
                value={form.interest}
                onChange={handleChange("interest")}
                className="w-full appearance-none bg-transparent text-[15px] text-[#0B2540] outline-none"
              >
                {interestOptions.map((option, index) => (
                  <option
                    key={option}
                    value={index === 0 ? "" : option}
                    disabled={index === 0}
                  >
                    {option}
                  </option>
                ))}
              </select>
              <svg
                className="h-4 w-4 shrink-0 text-slate-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-[#0B2540]/15 px-4 py-3.5 focus-within:border-[#1E7FE0]">
              <Pencil className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
              <textarea
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange("message")}
                rows={5}
                required
                className="w-full resize-none bg-transparent text-[15px] text-[#0B2540] outline-none placeholder:text-slate-400"
              />
            </div>

            <button
              type="submit"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#0B2540] py-4 text-sm font-bold tracking-wide text-white transition hover:bg-[#0B2540]/90"
            >
              SEND MESSAGE
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}