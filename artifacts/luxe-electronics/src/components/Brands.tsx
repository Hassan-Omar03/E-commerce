import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const brands = [
  { name: "Apple", tagline: "Think Different." },
  { name: "Sony", tagline: "Be Moved." },
  { name: "Samsung", tagline: "Do What You Can't." },
  { name: "Microsoft", tagline: "Empowering Us All." },
  { name: "LG", tagline: "Life's Good." },
  { name: "Bose", tagline: "Better Sound." },
  { name: "Meta", tagline: "Beyond Reality." },
  { name: "Bang & Olufsen", tagline: "Pure, Essential." },
];

export default function Brands() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="py-24 bg-[#060606] border-t border-white/[0.05]" id="brands">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="text-white/30 text-sm tracking-[0.4em] uppercase">
            Our Partners in Excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px border border-white/[0.06] rounded-2xl overflow-hidden">
          {brands.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className="group interactive relative flex flex-col items-center justify-center py-10 px-6 bg-[#070707] border border-white/[0.04] hover:bg-white/[0.03] transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <h3 className="text-white/30 text-lg md:text-xl font-serif tracking-wider group-hover:text-white/80 transition-colors duration-500 text-center">
                {brand.name}
              </h3>
              <p className="text-white/15 text-[11px] tracking-[0.2em] uppercase mt-2 group-hover:text-white/30 transition-colors duration-500 text-center">
                {brand.tagline}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Luxury trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-8 mt-16"
        >
          {[
            { icon: "✦", label: "Authenticity Guaranteed" },
            { icon: "✦", label: "2-Year Warranty" },
            { icon: "✦", label: "Same-Day Delivery" },
            { icon: "✦", label: "White Glove Service" },
            { icon: "✦", label: "Premium Packaging" },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-2.5 text-white/25">
              <span className="text-blue-400/60 text-xs">{badge.icon}</span>
              <span className="text-xs tracking-[0.25em] uppercase">{badge.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
