import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";

const products = [
  {
    name: "iPhone 17 Pro",
    tagline: "Titanium Perfected.",
    image: "/images/iphone.png",
  },
  {
    name: "MacBook Pro M4",
    tagline: "Absolute Power.",
    image: "/images/macbook.png",
  },
  {
    name: "AirPods Pro",
    tagline: "Silence Redefined.",
    image: "/images/airpods.png",
  },
  {
    name: "Sony WH-1000XM5",
    tagline: "Pure Immersion.",
    image: "/images/sony-headphones.png",
  },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % products.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen min-h-[800px] w-full overflow-hidden bg-[#030005] flex items-center justify-center pt-20"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.12),transparent_60%)]" />
      </div>

      <motion.div 
        className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between h-full w-full max-w-6xl"
        style={{ y, opacity }}
      >
        <div className="flex-1 text-center md:text-left pt-10 md:pt-0">
          <motion.div
            key={`text-${currentIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
          >
            <h2 className="text-xs md:text-sm tracking-[0.3em] text-purple-300/80 uppercase mb-4 font-medium">
              {products[currentIndex].tagline}
            </h2>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-8 leading-tight tracking-wide">
              {products[currentIndex].name.split(' ').map((word, i) => (
                <span key={i} className="block">{word}</span>
              ))}
            </h1>
            <button className="interactive group relative px-8 py-3.5 bg-white text-black rounded-full text-xs font-medium tracking-[0.15em] uppercase overflow-hidden">
              <span className="relative z-10 flex items-center gap-3">
                Pre-order <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/90 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out" />
            </button>
          </motion.div>
        </div>

        <div className="flex-1 h-full relative w-full mt-12 md:mt-0">
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{
              x: mousePosition.x,
              y: mousePosition.y,
            }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
          >
            <motion.div
              key={`img-${currentIndex}`}
              initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
              className="w-full max-w-[280px] md:max-w-[380px] lg:max-w-[460px] aspect-square relative z-10"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-transparent blur-3xl opacity-40 rounded-full" />
              <motion.img
                src={products[currentIndex].image}
                alt={products[currentIndex].name}
                className="w-full h-full object-contain filter drop-shadow-[0_20px_40px_rgba(147,51,234,0.2)] relative z-10"
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Progress Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {products.map((_, i) => (
          <div key={i} className="w-12 h-[2px] bg-white/10 overflow-hidden rounded-full">
            {i === currentIndex && (
              <motion.div
                className="h-full bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 5, ease: "linear" }}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
