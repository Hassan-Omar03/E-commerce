import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Alexander Reeves",
    title: "CEO, Reeves Capital",
    location: "New York, USA",
    rating: 5,
    text: "LUXE is in a completely different league. I ordered the MacBook Pro M4 on a Monday — it was on my desk by Wednesday in immaculate packaging. The entire experience felt like buying from a private boutique, not an electronics store.",
    product: "MacBook Pro M4",
    initials: "AR",
    accent: "from-blue-600 to-blue-900",
  },
  {
    id: 2,
    name: "Isabelle Fontaine",
    title: "Creative Director, Maison Fontaine",
    location: "Paris, France",
    rating: 5,
    text: "I've purchased electronics from all over the world, and nothing compares to LUXE. The AirPods Pro arrived in a presentation box that I nearly didn't want to open. The quality, the service, the attention to detail — c'est magnifique.",
    product: "AirPods Pro 3",
    initials: "IF",
    accent: "from-rose-700 to-rose-900",
  },
  {
    id: 3,
    name: "Marcus Chen",
    title: "Tech Investor & Entrepreneur",
    location: "Singapore",
    rating: 5,
    text: "I gifted Apple Watch Ultra 2 from LUXE to three of my partners last quarter. The gift wrapping, the personalised note, the speed of delivery — all three called me to ask where I bought from. That's the power of LUXE.",
    product: "Apple Watch Ultra 2",
    initials: "MC",
    accent: "from-emerald-700 to-emerald-900",
  },
  {
    id: 4,
    name: "Sophia Hartmann",
    title: "Architect",
    location: "Zurich, Switzerland",
    rating: 5,
    text: "As someone who values craftsmanship and precision in everything, LUXE is the only place I trust for technology. The Sony WH-1000XM5 I received was pristine. The packaging alone is a work of art. Remarkable standard.",
    product: "Sony WH-1000XM5",
    initials: "SH",
    accent: "from-amber-700 to-amber-900",
  },
  {
    id: 5,
    name: "James Whitmore",
    title: "Film Director",
    location: "London, UK",
    rating: 5,
    text: "LUXE understands luxury in a way most brands pretend to. My PS5 Pro arrived same-day, and the experience felt cinematic — almost like unboxing a prop from a premium production. I won't buy electronics anywhere else.",
    product: "PS5 Pro",
    initials: "JW",
    accent: "from-violet-700 to-violet-900",
  },
  {
    id: 6,
    name: "Nadia Al-Rashid",
    title: "Digital Artist & Collector",
    location: "Dubai, UAE",
    rating: 5,
    text: "The Meta Quest 3 I ordered arrived ahead of schedule with a personalised setup guide. The LUXE team even followed up to ensure I was satisfied. In a world of transactional retailers, LUXE delivers an emotional experience.",
    product: "Meta Quest 3",
    initials: "NA",
    accent: "from-cyan-700 to-cyan-900",
  },
];

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i < rating ? "text-amber-400 fill-amber-400" : "text-white/20"}`}
        />
      ))}
    </div>
  );
}

const AUTO_ADVANCE_MS = 6000;

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  const prev = () => { setActive((a) => (a - 1 + testimonials.length) % testimonials.length); setProgress(0); };
  const next = () => { setActive((a) => (a + 1) % testimonials.length); setProgress(0); };

  useEffect(() => {
    setProgress(0);
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min((elapsed / AUTO_ADVANCE_MS) * 100, 100);
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setActive((a) => (a + 1) % testimonials.length);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return (
    <section className="py-32 bg-[#080808] overflow-hidden" id="reviews">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-blue-400 text-sm tracking-[0.3em] uppercase mb-4">
            Client Stories
          </p>
          <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight mb-4">
            What Our Clients Say
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-sm leading-relaxed">
            LUXE serves a discerning global clientele who expect the best — and
            receive it, every single time.
          </p>

          {/* Stats row */}
          <div className="flex justify-center gap-12 mt-12">
            {[
              { value: "4.97", label: "Average Rating" },
              { value: "98%", label: "Satisfaction Rate" },
              { value: "50K+", label: "Happy Clients" },
              { value: "120+", label: "Countries Served" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-semibold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-white/30 text-xs tracking-widest uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Featured testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
              className="glass rounded-2xl p-8 md:p-12 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/[0.015] rounded-full -translate-y-1/2 translate-x-1/4" />
              <Quote className="w-10 h-10 text-white/10 mb-6" />

              <p className="text-white/80 text-lg md:text-xl leading-relaxed font-light max-w-3xl mb-8">
                "{testimonials[active].text}"
              </p>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[active].accent} flex items-center justify-center text-white font-semibold text-sm flex-shrink-0`}
                  >
                    {testimonials[active].initials}
                  </div>
                  <div>
                    <p className="text-white font-medium text-base">
                      {testimonials[active].name}
                    </p>
                    <p className="text-white/40 text-sm">
                      {testimonials[active].title}
                    </p>
                    <p className="text-white/25 text-xs tracking-wide mt-0.5">
                      {testimonials[active].location}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start md:items-end gap-2">
                  <StarRow rating={testimonials[active].rating} />
                  <span className="text-white/30 text-xs tracking-[0.2em] uppercase">
                    Purchased: {testimonials[active].product}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2 items-center">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setActive(i); setProgress(0); }}
                  className="relative overflow-hidden rounded-full transition-all duration-500 h-2 bg-white/20 hover:bg-white/30"
                  style={{ width: i === active ? 56 : 8 }}
                >
                  {i === active && (
                    <span
                      className="absolute inset-y-0 left-0 bg-white rounded-full"
                      style={{ width: `${progress}%`, transition: "width 0.05s linear" }}
                    />
                  )}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={prev}
                className="interactive w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors duration-300"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                className="interactive w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors duration-300"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Grid of smaller testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.filter((_, i) => i !== active).slice(0, 3).map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
              onClick={() => setActive(testimonials.findIndex(x => x.id === t.id))}
              className="glass rounded-xl p-6 cursor-pointer hover:-translate-y-1 transition-all duration-300 hover:border-white/10"
            >
              <StarRow rating={t.rating} />
              <p className="text-white/50 text-sm leading-relaxed mt-3 mb-4 line-clamp-3">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full bg-gradient-to-br ${t.accent} flex items-center justify-center text-white text-xs font-semibold flex-shrink-0`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-white/80 text-sm font-medium">{t.name}</p>
                  <p className="text-white/30 text-xs">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
