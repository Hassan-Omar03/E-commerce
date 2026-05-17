import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, Star } from "lucide-react";

const trending = [
  {
    id: 1,
    rank: "01",
    name: "iPhone 17 Pro Max",
    category: "Smartphones",
    price: "$1,399",
    rating: 4.9,
    change: "+34%",
    image: "/images/iphone.png",
    desc: "The most powerful iPhone ever made. Titanium. A19 Pro. Camera system reborn.",
  },
  {
    id: 2,
    rank: "02",
    name: "MacBook Pro 16\" M4",
    category: "Laptops",
    price: "$2,999",
    rating: 4.9,
    change: "+21%",
    image: "/images/macbook.png",
    desc: "Outperforms any laptop. All day battery. Built for those who demand everything.",
  },
  {
    id: 3,
    rank: "03",
    name: "Sony WH-1000XM5",
    category: "Audio",
    price: "$349",
    rating: 4.8,
    change: "+18%",
    image: "/images/sony-headphones.png",
    desc: "Industry-leading noise cancellation. 30-hour battery. Engineered for silence.",
  },
  {
    id: 4,
    rank: "04",
    name: "PS5 Pro Console",
    category: "Gaming",
    price: "$699",
    rating: 4.8,
    change: "+29%",
    image: "/images/ps5.png",
    desc: "4K120. Ray tracing. The definitive gaming experience for a new generation.",
  },
  {
    id: 5,
    rank: "05",
    name: "Apple Watch Ultra 2",
    category: "Wearables",
    price: "$799",
    rating: 4.9,
    change: "+15%",
    image: "/images/apple-watch.png",
    desc: "Titanium case. Precision GPS. Built for athletes who push every limit.",
  },
  {
    id: 6,
    rank: "06",
    name: "Meta Quest 3",
    category: "VR / AR",
    price: "$499",
    rating: 4.7,
    change: "+42%",
    image: "/images/quest3.png",
    desc: "Mixed reality. Pancake lenses. The spatial computing era begins here.",
  },
];

export default function TrendingProducts() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="py-32 bg-[#080808]" id="trending">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-4 h-4 text-blue-400" />
            <p className="text-blue-400 text-sm tracking-[0.3em] uppercase">
              This Week
            </p>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
            Trending Now
          </h2>
          <p className="text-white/40 mt-4 max-w-lg text-sm leading-relaxed tracking-wide">
            The products our most discerning clients are buying right now.
            Updated weekly based on elite customer behaviour.
          </p>
        </motion.div>

        <div className="space-y-0">
          {trending.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group interactive border-b border-white/[0.06] py-6 md:py-8"
            >
              <div className="flex items-center gap-6 md:gap-12">
                {/* Rank */}
                <span className="text-white/[0.15] font-serif text-2xl md:text-4xl w-12 md:w-16 flex-shrink-0 group-hover:text-white/30 transition-colors duration-500">
                  {item.rank}
                </span>

                {/* Image */}
                <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 flex items-center justify-center bg-white/[0.03] rounded-xl overflow-hidden transition-all duration-500 group-hover:bg-white/[0.06]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 md:w-16 md:h-16 object-contain filter drop-shadow-lg transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Name + Desc */}
                <div className="flex-1 min-w-0">
                  <p className="text-white/30 text-[11px] tracking-[0.25em] uppercase mb-1">
                    {item.category}
                  </p>
                  <h3 className="text-white text-base md:text-xl font-medium tracking-wide group-hover:text-white transition-colors truncate">
                    {item.name}
                  </h3>
                  <p className="text-white/30 text-xs md:text-sm mt-1 leading-relaxed hidden md:block max-w-md">
                    {item.desc}
                  </p>
                </div>

                {/* Rating */}
                <div className="hidden lg:flex items-center gap-1 flex-shrink-0">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-white/60 text-sm">{item.rating}</span>
                </div>

                {/* Change */}
                <div className="hidden md:flex flex-shrink-0 items-center gap-1.5 px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                  <TrendingUp className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-400 text-xs font-medium">
                    {item.change}
                  </span>
                </div>

                {/* Price */}
                <div className="flex-shrink-0 text-right">
                  <p className="text-white text-base md:text-lg font-semibold">
                    {item.price}
                  </p>
                  <button className="mt-1 text-[10px] tracking-[0.2em] uppercase text-white/30 hover:text-white transition-colors duration-300 group-hover:text-white/60">
                    Shop Now →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
