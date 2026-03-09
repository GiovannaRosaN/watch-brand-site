import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import watchHero from "@/assets/watch-hero.png";
import watchPink from "@/assets/watch-pink.png";
import watchBlack from "@/assets/watch-black.png";
import watchSand from "@/assets/watch-sand.png";
import watchWhite from "@/assets/watch-white.png";

const bands = [
  { id: "mint", label: "Mint", color: "bg-mint", image: watchHero },
  { id: "pink", label: "Rose", color: "bg-rose", image: watchPink },
  { id: "black", label: "Charcoal", color: "bg-charcoal", image: watchBlack },
  { id: "sand", label: "Sand", color: "bg-sand-deep", image: watchSand },
  { id: "white", label: "White", color: "bg-secondary", image: watchWhite },
];

const PersonalizationSection = () => {
  const [selected, setSelected] = useState(0);

  return (
    <section id="customize" className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-display uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Personalize
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6">
            Your personality<br />on just a click
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Quick-swap bands with our patented snap-in system. Switch your style in seconds — no tools needed.
          </p>
        </motion.div>

        <div className="flex flex-col items-center gap-12">
          {/* Watch display */}
          <div className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.img
                key={selected}
                src={bands[selected].image}
                alt={`Hit'n Roll ${bands[selected].label} band`}
                initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotate: 5 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full object-contain drop-shadow-xl"
              />
            </AnimatePresence>
          </div>

          {/* Color selector */}
          <div className="flex items-center gap-4">
            {bands.map((band, i) => (
              <button
                key={band.id}
                onClick={() => setSelected(i)}
                className={`relative w-10 h-10 md:w-12 md:h-12 rounded-full ${band.color} transition-all duration-300 border-2 ${
                  selected === i ? "border-foreground scale-110 shadow-lg" : "border-transparent hover:scale-105"
                }`}
                aria-label={`Select ${band.label} band`}
              />
            ))}
          </div>
          <p className="font-display text-lg font-medium text-foreground">
            {bands[selected].label}
          </p>
        </div>
      </div>
    </section>
  );
};

export default PersonalizationSection;
