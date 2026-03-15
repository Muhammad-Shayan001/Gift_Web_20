/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Heart, Stars, Sparkles, Music, ArrowRight, Cake, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Components ---

const StarField = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {[...Array(100)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-white rounded-full"
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: Math.random() * 100 + '%',
            scale: Math.random() * 0.5 + 0.5,
            opacity: Math.random() * 0.5 + 0.2
          }}
          animate={{ 
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: Math.random() * 3 + 2, 
            repeat: Infinity,
            delay: Math.random() * 5
          }}
          style={{ width: '2px', height: '2px' }}
        />
      ))}
    </div>
  );
};

const FloatingHearts = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-500/20"
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: '110%',
            rotate: Math.random() * 360
          }}
          animate={{ 
            y: '-10%',
            rotate: Math.random() * 360 + 360
          }}
          transition={{ 
            duration: Math.random() * 15 + 10, 
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10
          }}
        >
          <Heart size={Math.random() * 40 + 20} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};

interface MemoryCardProps {
  image: string;
  title: string;
  caption: string;
  index: number;
}

const MemoryCard: React.FC<MemoryCardProps> = ({ image, title, caption, index }) => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative group cursor-pointer"
      onClick={handleClick}
    >
      <div className="glass rounded-3xl overflow-hidden transition-all duration-500 group-hover:scale-[1.02] group-hover:neon-border">
        <div className="h-64 overflow-hidden">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="p-6">
          <h3 className="font-display text-2xl mb-2 text-pink-400">{title}</h3>
          <p className="text-white/70 italic leading-relaxed">"{caption}"</p>
        </div>
      </div>
      
      <AnimatePresence>
        {isClicked && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 2, opacity: 1 }}
            exit={{ scale: 3, opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
          >
            <Heart className="text-pink-500 fill-pink-500" size={100} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [isCandleBlown, setIsCandleBlown] = useState(false);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  const handleBlowCandles = () => {
    setIsCandleBlown(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff00ff', '#7000ff', '#ffffff']
    });
    
    // Extra fireworks
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const memories = [
    {
      image: "https://picsum.photos/seed/anime-walk/800/600",
      title: "The First Walk",
      caption: "Under the cherry blossoms, where our story truly began."
    },
    {
      image: "https://picsum.photos/seed/anime-laugh/800/600",
      title: "Endless Laughter",
      caption: "Your smile is the brightest star in my universe."
    },
    {
      image: "https://picsum.photos/seed/anime-stars/800/600",
      title: "Starry Nights",
      caption: "Counting stars and making wishes that all came true with you."
    },
    {
      image: "https://picsum.photos/seed/anime-cafe/800/600",
      title: "Quiet Moments",
      caption: "The simplest times with you are my most precious treasures."
    }
  ];

  return (
    <div ref={containerRef} className="relative min-h-screen">
      <StarField />
      <FloatingHearts />

      {/* Hero Section */}
      <motion.section 
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="h-screen flex flex-col items-center justify-center relative z-20 px-4 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mb-8 relative"
        >
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-pink-500/30 neon-border relative z-10">
            <img 
              src="https://picsum.photos/seed/anime-couple/800/800" 
              alt="Anime Couple" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 border-2 border-dashed border-pink-500/20 rounded-full"
          />
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-display text-4xl md:text-7xl mb-6 neon-text tracking-tight"
        >
          To the Most Precious Person <br />
          <span className="italic text-pink-400">in My Life</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex flex-col items-center gap-4"
        >
          <p className="text-xl md:text-2xl text-white/60 font-light tracking-widest uppercase">
            Happy Birthday, My Love
          </p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-12"
          >
            <ArrowRight className="rotate-90 text-pink-500/50" size={32} />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Story Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto relative z-20">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-pink-500 uppercase tracking-widest text-sm font-semibold"
          >
            Our Journey
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl mt-4"
          >
            A Story Written in the Stars
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {memories.map((memory, i) => (
            <MemoryCard 
              key={i} 
              image={memory.image}
              title={memory.title}
              caption={memory.caption}
              index={i} 
            />
          ))}
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-40 px-6 relative z-20 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="max-w-4xl mx-auto text-center"
        >
          <Stars className="mx-auto mb-8 text-pink-500/50" size={48} />
          <h2 className="font-display text-3xl md:text-5xl italic leading-relaxed text-white/90">
            "In every universe, in every timeline, <br />
            I would always find my way back to you."
          </h2>
          <div className="mt-8 h-px w-24 bg-pink-500/30 mx-auto" />
        </motion.div>
      </section>

      {/* Surprise Ending Section */}
      <section className="min-h-screen flex flex-col items-center justify-center py-20 px-6 relative z-20">
        <AnimatePresence mode="wait">
          {!isCandleBlown ? (
            <motion.div
              key="cake"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="text-center"
            >
              <div className="relative mb-12">
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    filter: ["drop-shadow(0 0 5px #ffaa00)", "drop-shadow(0 0 15px #ffaa00)", "drop-shadow(0 0 5px #ffaa00)"]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-16 left-1/2 -translate-x-1/2 text-orange-400"
                >
                  <Sparkles size={48} />
                </motion.div>
                <div className="glass p-12 rounded-full inline-block relative">
                  <Cake size={120} className="text-pink-400" />
                </div>
              </div>
              
              <h2 className="font-display text-4xl mb-8">Make a Wish...</h2>
              
              <button
                onClick={handleBlowCandles}
                className="group relative px-8 py-4 bg-transparent border-2 border-pink-500 text-pink-500 rounded-full font-bold text-lg overflow-hidden transition-all hover:text-white"
              >
                <span className="relative z-10">Blow the Candles</span>
                <motion.div 
                  className="absolute inset-0 bg-pink-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-300"
                />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="message"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-center max-w-2xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 12, delay: 0.5 }}
                className="mb-12"
              >
                <Heart size={100} className="mx-auto text-pink-500 fill-pink-500" />
              </motion.div>
              
              <h2 className="font-display text-5xl md:text-7xl mb-8 neon-text">
                I am lucky to have you <br />
                in my life forever.
              </h2>
              
              <p className="text-xl text-white/60 italic">
                Happy Birthday, my beautiful wife. <br />
                May our love story continue to be the most beautiful one ever told.
              </p>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="mt-16 flex justify-center gap-6"
              >
                <Gift className="text-pink-400" />
                <Music className="text-pink-400" />
                <Sparkles className="text-pink-400" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center text-white/20 text-sm relative z-20">
        <p>© 2026 Eternal Love Story. Created with all my heart.</p>
      </footer>
    </div>
  );
}
