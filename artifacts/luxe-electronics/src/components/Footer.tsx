import { motion } from "framer-motion";

const links = {
  Shop: ["Smartphones", "Laptops", "Audio", "Gaming", "Wearables", "VR / AR", "Cameras", "Smart Home"],
  Company: ["About LUXE", "Our Story", "Careers", "Press", "Sustainability", "Investors"],
  Support: ["Contact Us", "Track Your Order", "Returns & Exchanges", "Warranty", "FAQ", "Live Chat"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility", "Sitemap"],
};

export default function Footer() {
  return (
    <footer className="bg-[#030303] border-t border-white/[0.05]">
      <div className="container mx-auto px-6 md:px-12 py-20">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row justify-between gap-16 mb-16">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="text-white text-2xl font-serif tracking-[0.3em] uppercase mb-4">
              LUXE
            </div>
            <p className="text-white/30 text-sm leading-relaxed mb-6">
              The world's finest electronics, curated for those who demand
              perfection. Premium. Exclusive. Timeless.
            </p>
            <div className="flex gap-4">
              {["X", "IG", "LI", "YT"].map((social) => (
                <button
                  key={social}
                  className="interactive w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/30 text-xs hover:border-white/30 hover:text-white transition-all duration-300"
                >
                  {social}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {Object.entries(links).map(([category, items]) => (
              <div key={category}>
                <h4 className="text-white/60 text-xs tracking-[0.3em] uppercase mb-5">
                  {category}
                </h4>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="interactive text-white/25 text-sm hover:text-white/70 transition-colors duration-300 tracking-wide"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/[0.05] pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/20 text-xs tracking-[0.25em] uppercase">
              &copy; {new Date().getFullYear()} LUXE Electronics. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay"].map((method) => (
                <span
                  key={method}
                  className="text-white/15 text-[11px] tracking-widest uppercase"
                >
                  {method}
                </span>
              ))}
            </div>
            <p className="text-white/20 text-xs tracking-[0.25em] uppercase">
              Crafted with precision.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
