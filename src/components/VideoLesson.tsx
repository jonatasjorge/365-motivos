import { motion } from "motion/react";

export default function VideoLesson() {
  return (
    <section className="py-24 px-4 relative max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">
          Vídeo aula ensinando <br />
          <span className="text-romantic-red font-script italic text-5xl md:text-6xl">como montar ❤️</span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-transparent via-romantic-red to-transparent mx-auto rounded-full" />
      </motion.div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        className="relative mx-auto max-w-[400px] aspect-[9/16] rounded-[40px] overflow-hidden shadow-2xl border-8 border-white/5 ring-1 ring-white/10"
      >
        <iframe
          src="https://www.youtube.com/embed/VEm2qsAqFaI"
          title="Vídeo aula Dia dos Namorados"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        ></iframe>
        
        {/* Subtle decorative overlays */}
        <div className="absolute inset-0 pointer-events-none border border-white/10 rounded-[32px] m-1" />
      </motion.div>
      
      <p className="mt-8 text-center text-romantic-pink/40 text-sm italic">
        Assista ao tutorial completo para um resultado perfeito ✨
      </p>
    </section>
  );
}
