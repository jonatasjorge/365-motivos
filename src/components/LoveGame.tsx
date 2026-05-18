import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { Heart, Trophy, Timer, RefreshCw, Sparkles, MessageCircleHeart } from "lucide-react";

interface Card {
  id: number;
  icon: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const ICONS = ["❤️", "💌", "🌹", "✨", "🕯️", "🧸", "💍", "🎀"];

const MESSAGES = [
  "Você é meu motivo favorito ❤️",
  "365 motivos para te amar 💖",
  "Você deixa tudo mais bonito ✨",
  "O amor mora nos detalhes 💌",
  "Meu lugar favorito é ao seu lado 🌹",
  "Cada segundo com você é um presente 💝",
  "Nosso amor é a melhor memória 📸"
];

export default function LoveGame() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [lastMessage, setLastMessage] = useState("");
  const [showWinScreen, setShowWinScreen] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const initializeGame = () => {
    const shuffledCards = [...ICONS, ...ICONS]
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({
        id: index,
        icon,
        isFlipped: false,
        isMatched: false,
      }));
    
    setCards(shuffledCards);
    setFlippedCards([]);
    setMoves(0);
    setMatches(0);
    setTime(0);
    setIsActive(false);
    setShowWinScreen(false);
    setLastMessage("");
    if (timerRef.current) clearInterval(timerRef.current);
  };

  useEffect(() => {
    initializeGame();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (isActive && matches < ICONS.length) {
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    } else if (matches === ICONS.length) {
      if (timerRef.current) clearInterval(timerRef.current);
      setTimeout(() => setShowWinScreen(true), 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, matches]);

  const handleCardClick = (id: number) => {
    if (!isActive) setIsActive(true);
    if (flippedCards.length === 2 || cards[id].isFlipped || cards[id].isMatched) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      const [firstId, secondId] = newFlipped;
      
      if (cards[firstId].icon === cards[secondId].icon) {
        // Match found
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[firstId].isMatched = true;
          matchedCards[secondId].isMatched = true;
          setCards(matchedCards);
          setFlippedCards([]);
          setMatches((prev) => prev + 1);
          setLastMessage(MESSAGES[Math.floor(Math.random() * MESSAGES.length)]);
        }, 600);
      } else {
        // No match
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[firstId].isFlipped = false;
          resetCards[secondId].isFlipped = false;
          setCards(resetCards);
          setFlippedCards([]);
        }, 1200);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <section className="py-24 px-4 relative max-w-5xl mx-auto overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-dark rounded-[50px] p-6 md:p-12 text-center border-white/10 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-romantic-red/10 via-transparent to-romantic-wine/10 pointer-events-none" />

        <div className="relative z-10 mb-8">
          <h2 className="font-serif text-3xl md:text-5xl font-black tracking-tight mb-2 text-white">Memórias do Amor ❤️</h2>
          <p className="text-romantic-pink/50 text-sm md:text-base font-light italic">Encontre os pares e descubra mensagens especiais.</p>
        </div>

        {/* Stats Bar */}
        <div className="flex justify-center gap-4 md:gap-8 mb-10 relative z-10">
          <div className="glass px-6 py-3 rounded-2xl flex items-center gap-3">
            <Timer className="w-5 h-5 text-romantic-pink/60" />
            <div className="text-left">
              <p className="text-[10px] uppercase tracking-widest text-romantic-pink/40">Tempo</p>
              <p className="text-lg font-bold tabular-nums text-white">{formatTime(time)}</p>
            </div>
          </div>
          <div className="glass px-6 py-3 rounded-2xl flex items-center gap-3">
            <Trophy className="w-5 h-5 text-romantic-gold" />
            <div className="text-left">
              <p className="text-[10px] uppercase tracking-widest text-romantic-pink/40">Movimentos</p>
              <p className="text-lg font-bold tabular-nums text-white">{moves}</p>
            </div>
          </div>
        </div>

        {/* Messages Alert */}
        <div className="h-12 mb-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {lastMessage && (
              <motion.div
                key={lastMessage}
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -10 }}
                className="flex items-center gap-3 bg-romantic-red/20 px-6 py-2 rounded-full border border-romantic-red/30 shadow-2xl"
              >
                <MessageCircleHeart className="w-5 h-5 text-romantic-red" />
                <p className="text-romantic-pink font-medium text-sm md:text-base">{lastMessage}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Game Grid */}
        <div className="grid grid-cols-4 gap-3 md:gap-6 relative z-10 max-w-2xl mx-auto">
          {cards.map((card) => (
            <motion.div
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className="aspect-square relative cursor-pointer group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ perspective: "1000px" }}
            >
              <motion.div
                className="w-full h-full relative"
                initial={false}
                animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Front (Hidden) */}
                <div 
                  className="absolute inset-0 glass rounded-xl md:rounded-3xl border-white/20 flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-colors shadow-inner"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <Heart className="w-6 md:w-10 h-6 md:h-10 text-romantic-red opacity-30 group-hover:opacity-50 transition-opacity" />
                </div>

                {/* Back (Icon) */}
                <div 
                  className={`absolute inset-0 rounded-xl md:rounded-3xl flex items-center justify-center text-3xl md:text-5xl shadow-xl
                    ${card.isMatched ? "bg-romantic-red/20 border-2 border-romantic-red" : "bg-white/10 border border-white/20"}
                  `}
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                  {card.icon}
                  {card.isMatched && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.5, 0] }}
                      transition={{ duration: 0.8 }}
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                      <Heart className="w-12 md:w-20 h-12 md:h-20 text-romantic-red fill-romantic-red opacity-50" />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.button
          onClick={initializeGame}
          className="mt-12 flex items-center gap-2 mx-auto text-romantic-pink/40 hover:text-white transition-colors text-xs uppercase tracking-widest font-bold"
        >
          <RefreshCw className="w-4 h-4" />
          Reiniciar Jogo
        </motion.button>

        {/* Win Screen Overlay */}
        <AnimatePresence>
          {showWinScreen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 bg-neutral-950/95 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center"
            >
              <div className="relative mb-8">
                 {[...Array(6)].map((_, i) => (
                   <motion.div
                     key={i}
                     initial={{ scale: 0, x: 0, y: 0 }}
                     animate={{ 
                       scale: [0, 1, 0],
                       x: Math.cos(i * 60 * Math.PI / 180) * 150,
                       y: Math.sin(i * 60 * Math.PI / 180) * 150
                     }}
                     transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                     className="absolute"
                   >
                     <Heart className="text-romantic-red fill-romantic-red w-8 h-8 opacity-40 blur-[1px]" />
                   </motion.div>
                 ))}
                 <div className="relative">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Trophy className="w-24 h-24 text-romantic-gold mb-4" />
                    </motion.div>
                    <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-romantic-gold animate-pulse" />
                 </div>
              </div>

              <h3 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter text-white">TODAS AS MEMÓRIAS ENCONTRADAS ❤️</h3>
              <p className="text-romantic-pink font-script text-3xl md:text-4xl mb-12 italic">Seu amor venceu o desafio!</p>

              <div className="grid grid-cols-2 gap-6 w-full max-w-sm mb-12">
                <div className="glass p-6 rounded-[32px]">
                   <p className="text-[10px] text-romantic-pink/40 uppercase tracking-widest mb-1">Passos</p>
                   <p className="text-3xl font-bold text-white">{moves}</p>
                </div>
                <div className="glass p-6 rounded-[32px]">
                   <p className="text-[10px] text-romantic-pink/40 uppercase tracking-widest mb-1">Tempo Final</p>
                   <p className="text-3xl font-bold text-white">{formatTime(time)}</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={initializeGame}
                className="px-12 py-5 bg-romantic-red text-white rounded-full font-black text-2xl shadow-[0_0_50px_rgba(193,18,31,0.5)] flex items-center gap-4 group"
              >
                <RefreshCw className="w-7 h-7 group-hover:rotate-180 transition-transform duration-500" />
                JOGAR NOVAMENTE ❤️
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Decorative Floating Hearts for section */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <motion.div 
          animate={{ y: [0, -40, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-20 left-10"
        >
          <Heart className="w-16 h-16 text-romantic-red fill-romantic-red" />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 40, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute bottom-20 right-10"
        >
          <Heart className="w-20 h-20 text-romantic-wine fill-romantic-wine" />
        </motion.div>
      </div>
    </section>
  );
}
