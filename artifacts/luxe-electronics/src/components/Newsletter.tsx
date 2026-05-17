import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export default function Newsletter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden" id="newsletter">
      {/* Background glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.06),transparent_60%)]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="text-blue-400 text-sm tracking-[0.3em] uppercase mb-4">
            Stay Ahead
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight mb-6">
            Access Before Anyone Else
          </h2>
          <p className="text-white/40 text-base leading-relaxed mb-12 max-w-lg mx-auto">
            Join the LUXE inner circle. Be first to know about exclusive
            launches, private sales, and limited-edition drops — delivered
            directly to your inbox.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="interactive flex-1 bg-white/[0.04] border border-white/10 text-white placeholder:text-white/25 px-5 py-4 text-sm tracking-wide outline-none focus:border-white/30 transition-colors duration-300 rounded-none"
              />
              <button
                type="submit"
                className="interactive flex items-center justify-center gap-2 px-8 py-4 bg-white text-black text-sm tracking-widest uppercase group hover:bg-white/90 transition-colors duration-300 flex-shrink-0"
              >
                Join
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center gap-3 py-4"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                <Check className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-white/70 tracking-wide">
                Welcome to the inner circle.
              </p>
            </motion.div>
          )}

          <p className="text-white/20 text-xs tracking-[0.2em] uppercase mt-6">
            No spam. Unsubscribe at any time. Exclusively for discerning clients.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
