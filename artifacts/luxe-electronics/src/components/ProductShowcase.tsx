import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";

const showcaseProducts = [
  {
    id: 1,
    name: "iPhone 17 Pro",
    subtitle: "Titanium. Redefined.",
    description:
      "Crafted from aerospace-grade titanium, the iPhone 17 Pro is the thinnest, most powerful iPhone ever made. The A19 Pro chip delivers performance that redefines what a smartphone can do.",
    specs: ["A19 Pro Chip", "48MP ProRAW Camera", "Titanium Build", "All-day Battery"],
    price: "$1,199",
    accent: "rgba(139, 92, 246, 0.15)",
    image: "/images/iphone.png",
  },
  {
    id: 2,
    name: "MacBook Pro M4",
    subtitle: "Absolute Power.",
    description:
      "The M4 chip delivers unprecedented performance — up to 3x faster than the fastest Intel Mac. With an immersive Liquid Retina XDR display, every pixel is a masterpiece.",
    specs: ["M4 Pro Chip", "Liquid Retina XDR", "22hr Battery", "6K Display Support"],
    price: "$2,499",
    accent: "rgba(99, 102, 241, 0.15)",
    image: "/images/macbook.png",
  },
  {
    id: 3,
    name: "PS5 Pro",
    subtitle: "Play Has No Limits.",
    description:
      "The PS5 Pro pushes the boundary of what a console can achieve. 4K120 gaming, full ray tracing across every title, and haptic feedback that makes every moment tangible.",
    specs: ["4K 120fps Gaming", "Full Ray Tracing", "2TB SSD", "DualSense Haptics"],
    price: "$699",
    accent: "rgba(59, 130, 246, 0.15)",
    image: "/images/ps5.png",
  },
  {
    id: 4,
    name: "Meta Quest 3",
    subtitle: "Reality, Expanded.",
    description:
      "Mixed reality has arrived. With pancake lens technology and the most advanced XR chip ever built, Quest 3 blends the digital and physical worlds in breathtaking clarity.",
    specs: ["Mixed Reality", "Pancake Lenses", "120Hz Display", "Hand Tracking"],
    price: "$499",
    accent: "rgba(168, 85, 247, 0.15)",
    image: "/images/quest3.png",
  },
];

export default function ProductShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % showcaseProducts.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + showcaseProducts.length) % showcaseProducts.length);
  const next = () => setCurrent((c) => (c + 1) % showcaseProducts.length);

  const product = showcaseProducts[current];

  return (
    <section
      ref={ref}
      className="relative py-24 lg:py-0 min-h-screen flex items-center justify-center overflow-hidden bg-[#030005]"
      id="showcase"
    >
      {/* Animated background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${current}`}
          className="absolute inset-0 z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          style={{ background: `radial-gradient(circle at 50% 50%, ${product.accent}, transparent 70%)` }}
        />
      </AnimatePresence>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.02]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "60px 60px" }}
      />

      <div className="container mx-auto px-6 md:px-12 z-10 w-full max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12 lg:mb-20 text-center"
        >
          <p className="text-purple-400 text-xs tracking-[0.3em] uppercase mb-3">
            Signature Experience
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-white tracking-wide">
            Product Showcase
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Product image */}
          <div className="flex-1 flex items-center justify-center w-full relative">
            <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent blur-3xl opacity-50 rounded-full" />
            <AnimatePresence mode="wait">
              <motion.div
                key={`img-${current}`}
                initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                className="w-full max-w-[240px] md:max-w-[280px] lg:max-w-[320px] relative z-10"
              >
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-auto object-contain filter drop-shadow-[0_20px_40px_rgba(147,51,234,0.15)]"
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Product content */}
          <div className="flex-1 w-full relative z-10">
            <div className="glass bg-black/40 backdrop-blur-xl border border-white/5 rounded-3xl p-8 lg:p-12 shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`content-${current}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                >
                  <p className="text-purple-300/80 text-xs tracking-[0.25em] uppercase mb-3 font-medium">
                    {product.subtitle}
                  </p>
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6 leading-tight tracking-wide">
                    {product.name}
                  </h3>
                  <p className="text-white/60 leading-relaxed mb-8 text-sm md:text-base font-light">
                    {product.description}
                  </p>

                  {/* Specs */}
                  <div className="grid grid-cols-2 gap-4 mb-10">
                    {product.specs.map((spec) => (
                      <div
                        key={spec}
                        className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)] flex-shrink-0" />
                        <span className="text-white/70 text-xs md:text-sm font-light tracking-wide">{spec}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-6 justify-between border-t border-white/10 pt-8 mt-4">
                    <div>
                      <p className="text-white/40 text-[10px] tracking-[0.2em] uppercase mb-1">
                        Starting at
                      </p>
                      <p className="text-white text-2xl md:text-3xl font-light tracking-wide">{product.price}</p>
                    </div>
                    <button className="interactive flex items-center justify-center gap-3 px-8 py-3.5 bg-white text-black rounded-full text-xs font-medium tracking-[0.15em] uppercase group hover:bg-purple-50 transition-all duration-300 w-full sm:w-auto">
                      Shop Now
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Navigation controls */}
        <div className="flex items-center justify-center gap-6 mt-12 lg:mt-20">
          <button
            onClick={prev}
            className="interactive w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/5 transition-all duration-300 backdrop-blur-sm"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex gap-2">
            {showcaseProducts.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-500 rounded-full ${
                  i === current
                    ? "w-8 h-1.5 bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                    : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="interactive w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/5 transition-all duration-300 backdrop-blur-sm"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
