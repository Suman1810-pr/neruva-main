import {
  Droplet,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
} from "react-icons/fa6";

const quickLinks = [
 { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Process", href: "#process" },
  { label: "Why Choose Us", href: "#whyus" },
  { label: "Who We Serve", href: "#serve" },
  { label: "Contact Us", href: "#contact" },
];

const industries = [
  { label: "Hotels", href: "#" },
  { label: "Restaurants", href: "#" },
  { label: "Retail Stores", href: "#" },
  { label: "Corporate Offices", href: "#" },
  { label: "Hospitals", href: "#" },
  { label: "Distributors", href: "#" },
];

const socialLinks = [
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaXTwitter, href: "#", label: "Twitter" },
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#0B2540] pt-20">
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        {/* Top grid */}
        <div className="grid grid-cols-1 gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.1fr]">
          {/* Brand column */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                <Droplet className="h-5 w-5 fill-[#5BA8F5] text-[#5BA8F5]" />
              </div>
              <span className="font-serif text-2xl text-white">
                Neruva <span className="text-[#5BA8F5]">Beverages</span>
              </span>
            </div>

            <p className="mb-6 max-w-sm text-[14px] leading-relaxed text-white/60">
              Delivering premium packaged water through advanced technology,
              rigorous quality control, and complete care at every step.
            </p>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-[#1E7FE0] hover:text-white"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-5 text-sm font-bold tracking-[0.15em] text-white">
              QUICK LINKS
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-[14px] text-white/60 transition hover:text-white"
                  >
                    <span className="h-px w-3 bg-[#5BA8F5]/50 transition-all group-hover:w-5 group-hover:bg-[#5BA8F5]" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries served */}
          <div>
            <h4 className="mb-5 text-sm font-bold tracking-[0.15em] text-white">
              WHO WE SERVE
            </h4>
            <ul className="flex flex-col gap-3">
              {industries.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-[14px] text-white/60 transition hover:text-white"
                  >
                    <span className="h-px w-3 bg-[#5BA8F5]/50 transition-all group-hover:w-5 group-hover:bg-[#5BA8F5]" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + newsletter */}
          <div>
            <h4 className="mb-5 text-sm font-bold tracking-[0.15em] text-white">
              GET IN TOUCH
            </h4>
            <ul className="mb-7 flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#5BA8F5]" />
                <span className="text-[14px] text-white/70">
                  +91 98765 43210
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#5BA8F5]" />
                <span className="text-[14px] text-white/70">
                  info@neruvabeverages.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5BA8F5]" />
                <span className="text-[14px] text-white/70">
                  Ankleshwar, Gujarat – 393002, India
                </span>
              </li>
            </ul>

            <form className="flex items-center overflow-hidden rounded-xl border border-white/15 bg-white/5">
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-transparent px-4 py-3 text-[13px] text-white outline-none placeholder:text-white/40"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-full shrink-0 items-center justify-center bg-[#1E7FE0] px-4 py-3 text-white transition hover:bg-[#1E7FE0]/85"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-white/10" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 py-7 sm:flex-row">
          <p className="text-[13px] text-white/50">
            © {new Date().getFullYear()} Neruva Beverages Pvt. Ltd. All
            rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[13px] text-white/50 transition hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="text-[13px] text-white/50 transition hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      {/* Decorative bottom accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#0B2540] via-[#1E7FE0] to-[#0B2540]" />
    </footer>
  );
}