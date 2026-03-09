import { motion } from "framer-motion";

const BrandStorySection = () => {
  return (
    <section id="story" className="section-padding bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-8"
        >
          <p className="text-sm font-display uppercase tracking-[0.3em] text-muted-foreground">
            Our Story
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight">
            Technology meets<br />
            <span className="text-gradient">personal expression</span>
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            <p>
              Hit'n Roll was born from a simple frustration: why is putting on a watch still so complicated?
              We set out to redesign the most overlooked part of wearable tech — the clasp.
            </p>
            <p>
              The result is a smartwatch that wraps, hits, and rolls onto your wrist in one fluid motion.
              No more fumbling with tiny pins or clasps. Just pure, intuitive design.
            </p>
            <p>
              But we didn't stop at function. With interchangeable snap-in bands in five curated colors,
              Hit'n Roll is as much about self-expression as it is about innovation.
              Because your watch should reflect who you are — all day, every day.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-12 border-t max-w-lg mx-auto">
            {[
              { value: "1s", label: "To put on" },
              { value: "5", label: "Band colors" },
              { value: "∞", label: "Possibilities" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-display font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandStorySection;
