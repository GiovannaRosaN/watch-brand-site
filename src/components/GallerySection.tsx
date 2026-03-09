import { motion } from "framer-motion";
import watchHero from "@/assets/watch-hero.png";
import watchPink from "@/assets/watch-pink.png";
import watchBlack from "@/assets/watch-black.png";
import watchSand from "@/assets/watch-sand.png";
import watchWhite from "@/assets/watch-white.png";

const images = [
  { src: watchHero, alt: "Mint band", label: "Mint" },
  { src: watchPink, alt: "Rose band", label: "Rose" },
  { src: watchBlack, alt: "Charcoal band", label: "Charcoal" },
  { src: watchSand, alt: "Sand band", label: "Sand" },
  { src: watchWhite, alt: "White band", label: "White" },
];

const GallerySection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-display uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Gallery
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Every Shade of You
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {images.map((img, i) => (
            <motion.div
              key={img.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative aspect-square rounded-2xl bg-card border overflow-hidden hover-lift flex items-center justify-center p-4"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-primary-foreground font-display text-sm font-medium text-center">
                  {img.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
