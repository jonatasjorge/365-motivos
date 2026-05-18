import { motion } from "motion/react";
import { Heart, ChevronDown } from "lucide-react";

export default function Hero() {
  const scrollToContent = () => {
    const nextSection = document.getElementById('contribuicao');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-12">
      <div className="z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <Heart className="w-16 h-16 text-romantic-red fill-romantic-red animate-pulse-slow" />
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-romantic-red rounded-full blur-xl"
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-serif text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-tight text-white drop-shadow-[0_0_15px_rgba(193,18,31,0.3)]"
        >
          365 motivos <br />
          <span className="text-romantic-red font-script italic text-6xl md:text-9xl block mt-2">para te amar ❤️</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-romantic-pink/90 text-lg md:text-2xl font-light mb-12 max-w-2xl mx-auto italic"
        >
          Um projeto feito com carinho para eternizar momentos especiais.
        </motion.p>

        <motion.div
          initial={{ y: 50, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 1, type: "spring" }}
          className="relative mb-16 group"
        >
          {/* Main Image with Glow */}
          <div className="absolute -inset-4 bg-romantic-red/30 blur-[40px] rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <img 
              src="https://imgur.com/YDxgdfg.png" 
              alt="365 Motivos" 
              className="w-full max-w-[500px] rounded-[32px] md:rounded-[48px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-white/10"
              referrerPolicy="no-referrer"
            />
            {/* Edge Glow */}
            <div className="absolute inset-0 rounded-[32px] md:rounded-[48px] ring-1 ring-white/20" />
          </motion.div>
        </motion.div>

        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToContent}
          className="group relative px-10 py-5 bg-romantic-red text-white rounded-full font-black text-xl overflow-hidden shadow-[0_0_30px_rgba(193,18,31,0.5)] transition-all hover:shadow-[0_0_50px_rgba(193,18,31,0.7)]"
        >
          <span className="relative z-10 flex items-center gap-3">
            VER MATERIAIS
            <ChevronDown className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
          </span>
          <motion.div
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
          />
        </motion.button>
      </div>

      {/* Parallax elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 opacity-20 hidden md:block"
      >
        <Heart className="w-12 h-12 text-romantic-wine" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 opacity-20 hidden md:block"
      >
        <Heart className="w-16 h-16 text-romantic-red" />
      </motion.div>
    </section>
  );
}
