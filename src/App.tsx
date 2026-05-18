import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart } from "lucide-react";
import Hero from "./components/Hero";
import ContributionCards from "./components/ContributionCards";
import OtherProducts from "./components/OtherProducts";
import DriveLink from "./components/DriveLink";
import VideoLesson from "./components/VideoLesson";
import Footer from "./components/Footer";
import BackgroundHearts from "./components/BackgroundHearts";

import LoveGame from "./components/LoveGame";

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-neutral-950 flex flex-col items-center justify-center font-sans"
    >
      <div className="relative">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-romantic-red blur-[40px] rounded-full"
        />
        <Heart className="w-20 h-20 text-romantic-red fill-romantic-red relative z-10" />
      </div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-12 font-script text-3xl text-romantic-pink tracking-[0.2em] italic"
      >
        Preparando com amor...
      </motion.p>
    </motion.div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading assets
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative font-sans selection:bg-romantic-red selection:text-white">
      <AnimatePresence>
        {isLoading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      <BackgroundHearts />
      
      <div className="relative z-10">
        <Hero />
        <ContributionCards />
        <OtherProducts />
        <DriveLink />
        <VideoLesson />
        <LoveGame />
        <Footer />
      </div>
    </main>
  );
}

