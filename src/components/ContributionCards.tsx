import { motion, AnimatePresence } from "motion/react";
import { Copy, CheckCircle2, Heart, Sparkles } from "lucide-react";
import { useState } from "react";

const cards = [
  {
    value: "10,90",
    label: "Contribuição básica",
    perks: "Apoio ao projeto",
    highlight: false,
  },
  {
    value: "12,90",
    label: "Gesto de carinho",
    perks: "Carinho especial ❤️",
    highlight: false,
  },
  {
    value: "14,90",
    label: "Apoio especial",
    perks: "Gratidão imensa",
    highlight: true,
    tag: "Mais escolhida 🙌🏽",
  },
  {
    value: "19,90",
    label: "Contribuição especial",
    perks: "Abençoa o projeto ❤️",
    highlight: false,
    description: "Para quem quer apoiar ainda mais esse sonho"
  },
];

export default function ContributionCards() {
  const [copied, setCopied] = useState(false);
  const pixKey = "62981826492";

  const copyPix = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contribuicao" className="py-24 px-4 relative max-w-7xl mx-auto">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
          Contribua com o valor que <br />
          <span className="text-romantic-red font-script italic text-5xl md:text-6xl">tocar seu coração 🙏🏽❤️</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className={`relative p-8 rounded-3xl transition-all duration-500 flex flex-col items-center text-center overflow-hidden
              ${card.highlight 
                ? "bg-romantic-red/10 border-2 border-romantic-red shadow-[0_0_30px_rgba(193,18,31,0.2)]" 
                : "glass border-white/5 hover:bg-white/10"
              }`}
          >
            {card.highlight && (
              <>
                <div className="absolute top-0 right-0 bg-romantic-red text-white px-4 py-1 text-xs font-bold rounded-bl-xl flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {card.tag}
                </div>
                <motion.div
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-tr from-romantic-red/10 to-transparent pointer-events-none"
                />
              </>
            )}

            <h3 className="text-romantic-pink/70 text-sm font-medium uppercase tracking-widest mb-4">
              {card.label}
            </h3>
            
            <div className="flex items-baseline mb-4">
              <span className="text-xl font-light text-romantic-pink/50 mr-1">R$</span>
              <span className="text-5xl font-serif font-bold text-white">{card.value}</span>
            </div>

            <p className="text-romantic-red font-medium mb-4 flex items-center gap-2">
              <Heart className="w-4 h-4 fill-romantic-red" />
              {card.perks}
            </p>

            {card.description && (
              <p className="text-romantic-pink/60 text-xs italic leading-relaxed">
                {card.description}
              </p>
            )}
            
            {card.highlight && (
               <div className="mt-6 w-full h-1 bg-gradient-to-r from-transparent via-romantic-red to-transparent rounded-full opacity-50" />
            )}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-romantic-pink/90 text-lg flex items-center justify-center gap-2">
          <span className="animate-bounce">💎</span>
          Muitas pessoas contribuem com <span className="font-bold text-romantic-red">+R$30</span> como forma de gratidão ❤️
        </p>
      </motion.div>

      {/* PIX BOX */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto glass-dark rounded-[40px] p-8 md:p-12 border-white/10 shadow-2xl relative"
      >
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-romantic-pink/60 text-xs font-bold uppercase tracking-[0.2em] mb-4">Transferência via Pix</h3>
            <div className="space-y-4">
              <div>
                <p className="text-romantic-pink/40 text-[10px] uppercase tracking-wider mb-1">Chave Pix (Celular)</p>
                <p className="text-2xl font-mono font-bold text-white tracking-tighter">{pixKey}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-romantic-pink/40 text-[10px] uppercase tracking-wider mb-1">Banco</p>
                  <p className="text-sm font-medium text-romantic-pink/80">Kiwify lp</p>
                </div>
                <div>
                  <p className="text-romantic-pink/40 text-[10px] uppercase tracking-wider mb-1">Nome</p>
                  <p className="text-sm font-medium text-romantic-pink/80">Jonatas Souza Jorge</p>
                </div>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={copyPix}
            className={`relative px-8 py-5 rounded-2xl font-bold flex items-center gap-3 transition-all h-fit ${
              copied ? "bg-green-500 text-white shadow-[0_0_30px_rgba(34,197,94,0.4)]" : "bg-white text-black hover:bg-romantic-pink"
            }`}
          >
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.div
                  key="check"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  PIX COPIADO!
                </motion.div>
              ) : (
                <motion.div
                  key="copy"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="flex items-center gap-2"
                >
                  <Copy className="w-5 h-5" />
                  COPIAR CHAVE PIX
                  <motion.div
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <Heart className="w-4 h-4 text-romantic-red fill-romantic-red ml-1" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
