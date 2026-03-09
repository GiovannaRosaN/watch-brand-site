import { useState } from "react";
import { motion } from "framer-motion";
import { Star, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import watchHero from "@/assets/watch-hero.png";
import watchPink from "@/assets/watch-pink.png";
import watchBlack from "@/assets/watch-black.png";
import watchSand from "@/assets/watch-sand.png";
import watchWhite from "@/assets/watch-white.png";

const products = [
  {
    name: "Hit'n Roll — Mint",
    price: 299,
    rating: 4.9,
    reviews: 128,
    image: watchHero,
    colors: ["bg-mint"],
  },
  {
    name: "Hit'n Roll — Rose",
    price: 299,
    rating: 4.8,
    reviews: 94,
    image: watchPink,
    colors: ["bg-rose"],
  },
  {
    name: "Hit'n Roll — Charcoal",
    price: 319,
    rating: 5.0,
    reviews: 156,
    image: watchBlack,
    colors: ["bg-charcoal"],
  },
  {
    name: "Hit'n Roll — Sand",
    price: 299,
    rating: 4.7,
    reviews: 73,
    image: watchSand,
    colors: ["bg-sand-deep"],
  },
];

const ShopSection = () => {
  return (
    <section id="shop" className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-display uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Shop
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Find Your Match
          </h2>
          <p className="text-muted-foreground text-lg">
            Free shipping worldwide. 30-day returns.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, i) => (
            <ProductCard key={product.name} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface Product {
  name: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  colors: string[];
}

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-background rounded-2xl border overflow-hidden hover-lift"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-square p-6 flex items-center justify-center bg-card">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-4/5 h-4/5 object-contain"
          animate={{ scale: isHovered ? 1.08 : 1 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Info */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="font-display font-semibold text-foreground">{product.name}</h3>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star
                  key={j}
                  size={12}
                  className={j < Math.floor(product.rating) ? "fill-mint-deep text-mint-deep" : "text-border"}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">({product.reviews})</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-display font-bold text-foreground">${product.price}</span>
          <div className="flex gap-2">
            {product.colors.map((c) => (
              <span key={c} className={`w-5 h-5 rounded-full ${c} border`} />
            ))}
          </div>
        </div>

        <Button variant="cart" size="default" className="w-full gap-2">
          <ShoppingBag size={14} />
          Add to Cart
        </Button>
      </div>
    </motion.div>
  );
};

export default ShopSection;
