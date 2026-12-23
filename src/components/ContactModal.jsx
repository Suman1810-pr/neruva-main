// "use client";

// import { useState, useEffect, useCallback } from "react";
// import {
//   X,
//   User,
//   Phone,
//   Mail,
//   MapPin,
//   Clock,
//   Building2,
//   Pencil,
//   ArrowRight,
//   Droplet,
// } from "lucide-react";

// const interestOptions = [
//   "I'm Interested In",
//   "Becoming a Distributor",
//   "Bulk / Business Supply",
//   "Hotel & Hospitality Supply",
//   "General Inquiry",
//   "Other",
// ];

// const contactDetails = [
//   { icon: Phone, label: "PHONE", value: "+91 98765 43210" },
//   { icon: Mail, label: "EMAIL", value: "info@neruvabeverages.com" },
//   { icon: MapPin, label: "ADDRESS", value: "Ankleshwar, Gujarat, India" },
//   { icon: Clock, label: "HOURS", value: "Mon – Sat, 9 AM – 6 PM" },
// ];

// export default function ContactModal({ trigger }) {
//   const [isOpen, setIsOpen] = useState(false);
//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     interest: "",
//     message: "",
//   });

//   const openModal = () => setIsOpen(true);
//   const closeModal = useCallback(() => setIsOpen(false), []);

//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.key === "Escape") closeModal();
//     };
//     if (isOpen) {
//       document.addEventListener("keydown", handleKeyDown);
//       document.body.style.overflow = "hidden";
//     }
//     return () => {
//       document.removeEventListener("keydown", handleKeyDown);
//       document.body.style.overflow = "";
//     };
//   }, [isOpen, closeModal]);

//   const handleChange = (field) => (e) =>
//     setForm((prev) => ({ ...prev, [field]: e.target.value }));

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // TODO: wire up to your API route / email service
//     console.log("Contact form submitted:", form);
//     closeModal();
//   };

//   return (
//     <>
//       {trigger ? (
//         <span onClick={openModal} className="contents">
//           {trigger}
//         </span>
//       ) : (
//         <button
//           onClick={openModal}
//           className="rounded-xl bg-[#0B2540] px-6 py-3.5 text-sm font-bold tracking-wide text-white transition hover:bg-[#0B2540]/90"
//         >
//           GET IN TOUCH
//         </button>
//       )}

//       {isOpen && (
//         <div
//           className="fixed inset-0 z-[999] flex items-center justify-center bg-[#0B2540]/60 p-4 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
//           onClick={closeModal}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-2xl animate-[scaleIn_0.25s_ease-out] md:grid-cols-[0.85fr_1.15fr]"
//           >
//             {/* Close button */}
//             <button
//               onClick={closeModal}
//               aria-label="Close contact form"
//               className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 md:right-5 md:top-5"
//             >
//               <X className="h-4 w-4" />
//             </button>

//             {/* Left column - content */}
//             <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B2540] to-[#123A63] px-8 py-10 text-white sm:px-10">
//               {/* decorative dot grid */}
//               <div className="pointer-events-none absolute -right-6 -top-6 grid grid-cols-5 gap-2 opacity-20">
//                 {Array.from({ length: 25 }).map((_, i) => (
//                   <span key={i} className="h-1 w-1 rounded-full bg-white" />
//                 ))}
//               </div>

//               <div>
//                 <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
//                   <Droplet className="h-6 w-6 fill-[#5BA8F5] text-[#5BA8F5]" />
//                 </div>

//                 <span className="mb-3 block text-xs font-bold tracking-[0.2em] text-[#7FB8F0]">
//                   LET&apos;S CONNECT
//                 </span>

//                 <h3 className="font-serif text-3xl leading-[1.15] sm:text-4xl">
//                   We&apos;re Here to
//                   <br />
//                   <span className="text-[#7FB8F0]">Help You</span>
//                 </h3>

//                 <span className="mt-5 mb-5 block h-[3px] w-12 bg-[#5BA8F5]" />

//                 <p className="text-[14px] leading-relaxed text-white/70">
//                   Have a question, need more information, or want to become a
//                   distributor? Get in touch with us today.
//                 </p>
//               </div>

//               <div className="mt-10 flex flex-col gap-4">
//                 {contactDetails.map((item) => {
//                   const Icon = item.icon;
//                   return (
//                     <div key={item.label} className="flex items-center gap-3">
//                       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
//                         <Icon className="h-4 w-4 text-[#7FB8F0]" strokeWidth={1.75} />
//                       </div>
//                       <div>
//                         <p className="text-[10px] font-bold tracking-[0.15em] text-[#7FB8F0]">
//                           {item.label}
//                         </p>
//                         <p className="text-[13px] text-white/90">{item.value}</p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Right column - form */}
//             <div className="max-h-[85vh] overflow-y-auto px-8 py-10 sm:px-10">
//               <h3 className="font-serif text-2xl text-[#0B2540] sm:text-3xl">
//                 Send Us a <span className="text-[#3B7DE8]">Message</span>
//               </h3>
//               <span className="mt-3 mb-7 block h-[3px] w-10 bg-[#1E7FE0]" />

//               <form onSubmit={handleSubmit} className="flex flex-col gap-5">
//                 <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//                   <div className="flex items-center gap-3 rounded-xl border border-[#0B2540]/15 px-4 py-3.5 focus-within:border-[#1E7FE0]">
//                     <User className="h-5 w-5 shrink-0 text-slate-400" />
//                     <input
//                       type="text"
//                       placeholder="Your Name"
//                       value={form.name}
//                       onChange={handleChange("name")}
//                       required
//                       className="w-full bg-transparent text-[15px] text-[#0B2540] outline-none placeholder:text-slate-400"
//                     />
//                   </div>

//                   <div className="flex items-center gap-3 rounded-xl border border-[#0B2540]/15 px-4 py-3.5 focus-within:border-[#1E7FE0]">
//                     <Phone className="h-5 w-5 shrink-0 text-slate-400" />
//                     <input
//                       type="tel"
//                       placeholder="Phone Number"
//                       value={form.phone}
//                       onChange={handleChange("phone")}
//                       className="w-full bg-transparent text-[15px] text-[#0B2540] outline-none placeholder:text-slate-400"
//                     />
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-3 rounded-xl border border-[#0B2540]/15 px-4 py-3.5 focus-within:border-[#1E7FE0]">
//                   <Mail className="h-5 w-5 shrink-0 text-slate-400" />
//                   <input
//                     type="email"
//                     placeholder="Email Address"
//                     value={form.email}
//                     onChange={handleChange("email")}
//                     required
//                     className="w-full bg-transparent text-[15px] text-[#0B2540] outline-none placeholder:text-slate-400"
//                   />
//                 </div>

//                 <div className="flex items-center gap-3 rounded-xl border border-[#0B2540]/15 px-4 py-3.5 focus-within:border-[#1E7FE0]">
//                   <Building2 className="h-5 w-5 shrink-0 text-slate-400" />
//                   <select
//                     value={form.interest}
//                     onChange={handleChange("interest")}
//                     className="w-full appearance-none bg-transparent text-[15px] text-[#0B2540] outline-none"
//                   >
//                     {interestOptions.map((option, index) => (
//                       <option
//                         key={option}
//                         value={index === 0 ? "" : option}
//                         disabled={index === 0}
//                       >
//                         {option}
//                       </option>
//                     ))}
//                   </select>
//                   <svg
//                     className="h-4 w-4 shrink-0 text-slate-400"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M19 9l-7 7-7-7"
//                     />
//                   </svg>
//                 </div>

//                 <div className="flex items-start gap-3 rounded-xl border border-[#0B2540]/15 px-4 py-3.5 focus-within:border-[#1E7FE0]">
//                   <Pencil className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
//                   <textarea
//                     placeholder="Your Message"
//                     value={form.message}
//                     onChange={handleChange("message")}
//                     rows={4}
//                     required
//                     className="w-full resize-none bg-transparent text-[15px] text-[#0B2540] outline-none placeholder:text-slate-400"
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#0B2540] py-4 text-sm font-bold tracking-wide text-white transition hover:bg-[#0B2540]/90"
//                 >
//                   SEND MESSAGE
//                   <ArrowRight className="h-4 w-4" />
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       )}

//       <style jsx global>{`
//         @keyframes fadeIn {
//           from {
//             opacity: 0;
//           }
//           to {
//             opacity: 1;
//           }
//         }
//         @keyframes scaleIn {
//           from {
//             opacity: 0;
//             transform: scale(0.95) translateY(8px);
//           }
//           to {
//             opacity: 1;
//             transform: scale(1) translateY(0);
//           }
//         }
//       `}</style>
//     </>
//   );
// }




"use client";

import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  X,
  User,
  Phone,
  Mail,
  MapPin,
  Clock,
  Building2,
  Pencil,
  ArrowRight,
  Droplet,
} from "lucide-react";

const interestOptions = [
  "I'm Interested In",
  "Becoming a Distributor",
  "Bulk / Business Supply",
  "Hotel & Hospitality Supply",
  "General Inquiry",
  "Other",
];

const contactDetails = [
  { icon: Phone, label: "PHONE", value: "+91 98765 43210" },
  { icon: Mail, label: "EMAIL", value: "info@neruvabeverages.com" },
  { icon: MapPin, label: "ADDRESS", value: "Ankleshwar, Gujarat, India" },
  { icon: Clock, label: "HOURS", value: "Mon – Sat, 9 AM – 6 PM" },
];

export default function ContactModal({ trigger }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "",
    message: "",
  });

  // createPortal needs document to exist, so only render the portal after mount (avoids SSR mismatch)
  useEffect(() => {
    setMounted(true);
  }, []);

  const openModal = () => setIsOpen(true);
  const closeModal = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeModal]);

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: wire up to your API route / email service
    console.log("Contact form submitted:", form);
    closeModal();
  };

  const modalMarkup = isOpen && (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-[#0B2540]/60 p-4 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
      onClick={closeModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-xl bg-white shadow-2xl animate-[scaleIn_0.25s_ease-out] md:grid-cols-[0.85fr_1.15fr]"
      >
        {/* Close button */}
        <button
          onClick={closeModal}
          aria-label="Close contact form"
          className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 md:right-5 md:top-5"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left column - content */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B2540] to-[#123A63] px-8 py-10 text-white sm:px-10">
          {/* decorative dot grid */}
          <div className="pointer-events-none absolute -right-6 -top-6 grid grid-cols-5 gap-2 opacity-20">
            {Array.from({ length: 25 }).map((_, i) => (
              <span key={i} className="h-1 w-1 rounded-full bg-white" />
            ))}
          </div>

          <div>
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
              <Droplet className="h-6 w-6 fill-[#5BA8F5] text-[#5BA8F5]" />
            </div>

            <span className="mb-3 block text-xs font-bold tracking-[0.2em] text-[#7FB8F0]">
              LET&apos;S CONNECT
            </span>

            <h3 className="font-serif text-3xl leading-[1.15] sm:text-4xl">
              We&apos;re Here to
              <br />
              <span className="text-[#7FB8F0]">Help You</span>
            </h3>

            <span className="mt-5 mb-5 block h-[3px] w-12 bg-[#5BA8F5]" />

            <p className="text-[14px] leading-relaxed text-white/70">
              Have a question, need more information, or want to become a
              distributor? Get in touch with us today.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4">
            {contactDetails.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                    <Icon className="h-4 w-4 text-[#7FB8F0]" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.15em] text-[#7FB8F0]">
                      {item.label}
                    </p>
                    <p className="text-[13px] text-white/90">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column - form */}
        <div className="max-h-[85vh] overflow-y-auto px-8 py-10 sm:px-10">
          <h3 className="font-serif text-2xl text-[#0B2540] sm:text-3xl">
            Send Us a <span className="text-[#3B7DE8]">Message</span>
          </h3>
          <span className="mt-3 mb-7 block h-[3px] w-10 bg-[#1E7FE0]" />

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
                rows={4}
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
    </div>
  );

  return (
    <>
      {trigger ? (
        <span onClick={openModal} className="contents">
          {trigger}
        </span>
      ) : (
        <button
          onClick={openModal}
          className="rounded-xl bg-[#0B2540] px-6 py-3.5 text-sm font-bold tracking-wide text-white transition hover:bg-[#0B2540]/90"
        >
          GET IN TOUCH
        </button>
      )}

      {/* Portal the modal to document.body so it always positions relative to
          the real viewport, regardless of any transformed/animated ancestor
          (Framer Motion, GSAP, etc.) between this component and <body>. */}
      {mounted && modalMarkup && createPortal(modalMarkup, document.body)}

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(8px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </>
  );
}