// "use client";

// import Link from "next/link";

// const NAV_LINKS = [
//   { label: "About Us", href: "#about" },
//   { label: "Our Products", href: "#products" },
//   { label: "Manufacturing", href: "#manufacturing" },
//   { label: "Quality", href: "#quality" },
//   { label: "Distribution", href: "#distribution" },
//   { label: "Contact Us", href: "#contact" },
// ];

// export default function Navbar({ active = "About Us" }) {
//   return (
//     <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
//       {" "}
//       <div className="mx-auto flex h-full max-w-[1536px] items-center justify-between px-8 py-4 lg:px-14">
//         {/* Logo */}
//         <Link href="/" className="group flex items-center gap-3">
//           <span className="relative flex h-11 w-11 items-center justify-center">
//             <svg
//               viewBox="0 0 48 48"
//               className="h-11 w-11 transition-transform duration-300 group-hover:scale-105"
//             >
//               <defs>
//                 <linearGradient id="dropGrad" x1="0" y1="0" x2="1" y2="1">
//                   <stop offset="0%" stopColor="#0B2540" />
//                   <stop offset="100%" stopColor="#4E8FC4" />
//                 </linearGradient>
//               </defs>
//               <path
//                 d="M24 4C24 4 10 22 10 31.5C10 39.5 16.3 44 24 44C31.7 44 38 39.5 38 31.5C38 22 24 4 24 4Z"
//                 fill="url(#dropGrad)"
//               />
//               <path
//                 d="M17 30c0 5 3 8 7 8"
//                 stroke="white"
//                 strokeOpacity="0.6"
//                 strokeWidth="2.2"
//                 strokeLinecap="round"
//                 fill="none"
//               />
//             </svg>
//           </span>
//           <span className="flex flex-col leading-none">
//             <span className="text-2xl font-bold tracking-tight text-[#0B2540]">
//               NERUVA
//             </span>
//             <span className="mt-1 flex items-center gap-2 text-[10px] font-medium tracking-[0.25em] text-[#5B7186]">
//               <span className="h-px w-4 bg-[#5B7186]/50" />
//               BEVERAGES
//               <span className="h-px w-4 bg-[#5B7186]/50" />
//             </span>
//           </span>
//         </Link>

//         {/* Links */}
//         <nav className="hidden items-center gap-9 lg:flex">
//           {NAV_LINKS.map((link) => {
//             const isActive = link.label === active;
//             return (
//               <Link
//                 key={link.label}
//                 href={link.href}
//                 className="group relative text-[15px] font-medium text-[#10304F]"
//               >
//                 {link.label}
//                 <span
//                   className={`absolute -bottom-1.5 left-0 h-[2px] bg-[#0B2540] transition-all duration-300 ${
//                     isActive ? "w-full" : "w-0 group-hover:w-full"
//                   }`}
//                 />
//               </Link>
//             );
//           })}
//         </nav>

//         {/* Spacer reserved for the floating PartnerCTA panel on desktop */}
//         <div className="hidden w-[220px] lg:block" aria-hidden />
//       </div>
//     </header>
//   );
// }


"use client";

import Link from "next/link";
import { useScrolled } from "./useScrolled";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Process", href: "#process" },
  { label: "Why Choose Us", href: "#whyus" },
  { label: "Who We Serve", href: "#serve" },
  { label: "Contact Us", href: "#contact" },
];

export default function Navbar({ active = "About Us" }) {
  const scrolled = useScrolled(40);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? "bg-white/85 shadow-[0_8px_30px_-12px_rgba(11,37,64,0.25)] backdrop-blur-md"
          : "bg-transparent shadow-none"
      }`}
    >
      <div
        className={`mx-auto flex h-full max-w-[1536px] items-center justify-between px-8 transition-all duration-500 lg:px-14 ${
          scrolled ? "py-3" : "py-4"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <span
            className={`relative flex items-center justify-center transition-all duration-500 ${
              scrolled ? "h-9 w-9" : "h-11 w-11"
            }`}
          >
            <svg
              viewBox="0 0 48 48"
              className="h-full w-full transition-transform duration-300 group-hover:scale-105"
            >
              <defs>
                <linearGradient id="dropGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0B2540" />
                  <stop offset="100%" stopColor="#4E8FC4" />
                </linearGradient>
              </defs>
              <path
                d="M24 4C24 4 10 22 10 31.5C10 39.5 16.3 44 24 44C31.7 44 38 39.5 38 31.5C38 22 24 4 24 4Z"
                fill="url(#dropGrad)"
              />
              <path
                d="M17 30c0 5 3 8 7 8"
                stroke="white"
                strokeOpacity="0.6"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={`font-bold tracking-tight text-[#0B2540] transition-all duration-500 ${
                scrolled ? "text-xl" : "text-2xl"
              }`}
            >
              NERUVA
            </span>
            <span className="mt-1 flex items-center gap-2 text-[10px] font-medium tracking-[0.25em] text-[#5B7186]">
              <span className="h-px w-4 bg-[#5B7186]/50" />
              BEVERAGES
              <span className="h-px w-4 bg-[#5B7186]/50" />
            </span>
          </span>
        </Link>

        {/* Links */}
        <nav className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = link.label === active;
            return (
              <Link
                key={link.label}
                href={link.href}
                className="group relative text-[15px] font-medium text-[#10304F]"
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-[2px] bg-[#0B2540] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Spacer reserved for the floating PartnerCTA panel on desktop */}
        <div className="hidden w-[220px] lg:block" aria-hidden />
      </div>
    </header>
  );
}