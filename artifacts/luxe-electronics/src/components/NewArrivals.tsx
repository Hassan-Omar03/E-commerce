import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, ShoppingCart } from "lucide-react";

const arrivals = [
  {
    id: 1,
    name: "AirPods Pro 3",
    category: "Audio",
    price: "$279",
    tag: "Just Dropped",
    image: "/images/airpods.png",
    desc: "Adaptive transparency. H3 chip. The future of personal audio.",
  },
  {
    id: 2,
    name: "iPhone 17 Pro",
    category: "Smartphones",
    price: "$1,199",
    tag: "New Release",
    image: "/images/iphone.png",
    desc: "Titanium. A19 Pro. The most capable iPhone ever engineered.",
  },
  {
    id: 3,
    name: "Beoplay A9 MK2",
    category: "Audio",
    price: "$2,499",
    tag: "Limited Edition",
    image: "/images/bo-speaker.png",
    desc: "360° sound. Oak frame. Crafted for rooms worth living in.",
  },
  {
    id: 4,
    name: "Sony WH-1000XM5",
    category: "Audio",
    price: "$349",
    tag: "Award Winner",
    image: "/images/sony-headphones.png",
    desc: "8 microphones. Auto noise cancellation. Industry benchmark.",
  },
  {
    id: 5,
    name: "Apple Watch Ultra 2",
    category: "Wearables",
    price: "$799",
    tag: "Pro Series",
    image: "/images/apple-watch.png",
    desc: "Titanium case. Dual-frequency GPS. Built for the extreme.",
  },
  {
    id: 6,
    name: "Meta Quest 3",
    category: "VR / AR",
    price: "$499",
    tag: "Gen 3",
    image: "/images/quest3.png",
    desc: "Mixed reality. 2x GPU performance. Spatial computing starts here.",
  },
];

export default function NewArrivals() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="py-32 bg-[#050505]" id="new-arrivals">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <p className="text-blue-400 text-sm tracking-[0.3em] uppercase">
                Fresh Arrivals
              </p>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
              New Arrivals
            </h2>
            <p className="text-white/40 mt-4 max-w-md text-sm leading-relaxed tracking-wide">
              The latest from the world's most coveted technology brands —
              arriving weekly at LUXE.
            </p>
          </div>
          <a
            href="#"
            className="interactive text-sm text-white/50 hover:text-white uppercase tracking-widest transition-colors mt-6 md:mt-0 flex items-center gap-2 group"
          >
            See All New Arrivals
            <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
          </a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {arrivals.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group interactive"
            >
              <div className="glass rounded-2xl overflow-hidden transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_30px_60px_-15px_rgba(255,255,255,0.06)]">
                {/* Image area */}
                <div className="relative p-8 pb-4 flex items-center justify-center h-52 overflow-hidden">
                  <div className="absolute top-4 left-4 z-10">
                    <span className="text-[10px] tracking-[0.2em] uppercase px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full border border-blue-500/20">
                      {item.tag}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/[0.02]" />
                  <motion.img
                    src={item.image}
                    alt={item.name}
                    className="h-36 object-contain filter drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 4 + i * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.3,
                    }}
                  />
                </div>

                {/* Info */}
                <div className="px-6 pb-6 pt-2">
                  <p className="text-white/30 text-[11px] tracking-[0.25em] uppercase mb-1">
                    {item.category}
                  </p>
                  <h3 className="text-white text-lg font-medium tracking-wide mb-1">
                    {item.name}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed mb-4">
                    {item.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-white text-xl font-semibold">
                      {item.price}
                    </span>
                    <button className="interactive flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-white/70 hover:bg-white hover:text-black text-xs tracking-widest uppercase transition-all duration-300 rounded-lg">
                      <ShoppingCart className="w-3.5 h-3.5" />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
