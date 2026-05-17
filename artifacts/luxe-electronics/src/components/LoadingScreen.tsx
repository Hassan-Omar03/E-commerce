import { motion } from "framer-motion";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 1.2, delay: 2.5, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={onComplete}
    >
      <div className="relative">
        <motion.div
          className="absolute inset-0 bg-white/10 blur-[60px] rounded-full"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.8, scale: 1.5 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <motion.h1
          className="text-6xl md:text-8xl font-serif text-white tracking-[0.2em] relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        >
          LUXE
        </motion.h1>
      </div>
    </motion.div>
  );
}
