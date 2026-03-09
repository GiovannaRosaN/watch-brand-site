import { motion } from "framer-motion";
import { Zap, Shield, Fingerprint } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Auto-Lock Clasp",
    description: "The Hit'n Roll mechanism wraps and locks onto your wrist in one smooth motion. No buckles, no pins — just snap and go.",
  },
  {
    icon: Fingerprint,
    title: "Perfect Fit",
    description: "Intelligent tension system adapts to your wrist size automatically, ensuring all-day comfort without readjustment.",
  },
  {
    icon: Shield,
    title: "Secure Hold",
    description: "Engineered lock-in design keeps the watch firmly in place during any activity — running, swimming, or sleeping.",
  },
];

const InnovationSection = () => {
  return (
    <section id="innovation" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-sm font-display uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Innovation
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6">
            The Hit'n Roll<br />Mechanism
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A revolutionary clasp system that redefines how you wear a watch.
            Wrap it, hit it, roll — done.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group p-8 rounded-2xl bg-card border hover-lift cursor-default"
            >
              <div className="w-14 h-14 rounded-2xl bg-mint/30 flex items-center justify-center mb-6 group-hover:bg-mint-deep/20 transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-mint-deep" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InnovationSection;
