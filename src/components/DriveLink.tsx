import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

export default function DriveLink() {
  const driveLink = "https://drive.google.com/drive/folders/1zHm_HMimglP0QzWmThuysPisxcTD5W5z?usp=sharing";

  return (
    <section className="py-24 px-4 relative max-w-5xl mx-auto">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="glass-dark rounded-[60px] p-12 md:p-20 text-center border-white/5 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-romantic-wine/10 to-transparent pointer-events-none" />
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mb-12 inline-block"
        >
          <img 
            src="https://imgur.com/I9MODI2.png" 
            alt="Google Drive Logo" 
            className="w-32 md:w-48 mx-auto drop-shadow-[0_0_30px_rgba(255,255,255,0.15)]"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="font-serif text-3xl md:text-5xl font-bold mb-6 text-white"
        >
          Todo o material em alta resolução
        </motion.h2>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-romantic-pink/70 mb-12 max-w-lg mx-auto leading-relaxed"
        >
          Acesse os arquivos originais prontos para impressão e uso digital em nossa pasta exclusiva do Google Drive.
        </motion.p>

        <motion.a
          href={driveLink}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05, y: -5 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-4 px-12 py-5 bg-white text-black rounded-full font-black text-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all hover:bg-romantic-pink hover:shadow-[0_20px_60px_rgba(193,18,31,0.3)] group"
        >
          ACESSAR DRIVE
          <ExternalLink className="w-6 h-6 group-hover:rotate-12 transition-transform text-romantic-red" />
        </motion.a>
      </motion.div>
    </section>
  );
}
