import { motion } from "motion/react";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 mt-24">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center gap-4 text-romantic-pink/30 font-light text-sm">
        <div className="flex items-center gap-2">
          Desenvolvido com
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Heart className="w-4 h-4 text-romantic-red fill-romantic-red" />
          </motion.div>
          para o seu Dia dos Namorados
        </div>
        <p>&copy; {new Date().getFullYear()} Eterno Amor. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
