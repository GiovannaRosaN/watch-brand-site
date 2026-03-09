import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import watchHero from "@/assets/watch-hero.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center section-padding pt-24 overflow-hidden bg-cream">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-sm font-display uppercase tracking-[0.3em] text-muted-foreground"
            >
              Hit'n Roll Smartwatch
            </motion.p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] tracking-tight text-foreground">
              Take<br />Your<br />
              <span className="text-gradient">Time</span>
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-md leading-relaxed font-body">
            The smartwatch that wraps around your wrist and locks automatically.
            Effortless style, zero hassle.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="hero" size="xl">
              Buy Now
            </Button>
            <Button variant="outline" size="xl" className="rounded-full font-display tracking-wide">
              Discover More
            </Button>
          </div>
        </motion.div>

        {/* Watch Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative">
            <motion.img
              src={watchHero}
              alt="Hit'n Roll Smartwatch in mint green"
              className="w-[320px] md:w-[450px] lg:w-[520px] drop-shadow-2xl"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute inset-0 bg-mint/20 rounded-full blur-[100px] -z-10 scale-75" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
