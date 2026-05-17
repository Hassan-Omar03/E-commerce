import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const categories = [
  "Smartphones", "Laptops", "Audio", "Gaming", "Wearables", "VR / AR", "Smart Home", "Cameras"
];

export default function Categories() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="py-32 bg-[#0a0a0a]" id="categories">
      <div className="container mx-auto px-6 md:px-12">
        <div ref={ref} className="space-y-4">
          {categories.map((category, i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group interactive border-b border-white/10 py-6 md:py-10 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/5 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out" />
              <div className="flex items-center justify-between relative z-10 px-4">
                <span className="text-white/30 text-xl font-serif">{(i + 1).toString().padStart(2, '0')}</span>
                <h3 className="text-4xl md:text-6xl font-serif text-white/50 group-hover:text-white transition-colors duration-500 uppercase tracking-wider flex-1 text-center md:text-left md:ml-12">
                  {category}
                </h3>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-white transform translate-x-[-20px] group-hover:translate-x-0">
                  Explore →
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
