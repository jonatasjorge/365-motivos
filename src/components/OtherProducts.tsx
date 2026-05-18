import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export default function OtherProducts() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-2">Outros produtos</h2>
          <div className="w-12 h-1 bg-romantic-red mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="glass rounded-[50px] p-20 flex flex-col items-center justify-center relative overflow-hidden group border-white/5"
        >
          {/* Decorative glows */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-romantic-red/10 blur-[60px] rounded-full group-hover:bg-romantic-red/20 transition-all duration-700" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-romantic-wine/10 blur-[60px] rounded-full group-hover:bg-romantic-wine/20 transition-all duration-700" />
          
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-center"
          >
            <Sparkles className="w-10 h-10 text-romantic-gold mx-auto mb-6" />
            <h3 className="text-5xl md:text-7xl font-serif font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-romantic-pink via-white to-romantic-pink">
              EM BREVE... <span className="text-romantic-red inline-block animate-pulse">❤️</span>
            </h3>
            <p className="mt-6 text-romantic-pink/40 font-medium tracking-[0.4em] uppercase text-xs">Aguarde novidades especiais</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
