import { motion } from "framer-motion";
import { Briefcase, Dumbbell, Coffee, Moon } from "lucide-react";

const occasions = [
  {
    icon: Briefcase,
    title: "Work",
    description: "Sleek and professional. Pair with the Charcoal or Sand band for a refined look.",
    band: "Charcoal / Sand",
  },
  {
    icon: Dumbbell,
    title: "Sport",
    description: "Sweat-resistant and secure. The auto-lock clasp stays put through every workout.",
    band: "Mint / White",
  },
  {
    icon: Coffee,
    title: "Casual",
    description: "Effortless style for everyday moments. Mix and match to express yourself.",
    band: "Rose / Mint",
  },
  {
    icon: Moon,
    title: "Night Out",
    description: "Bold and elegant. The matte black finish commands attention after dark.",
    band: "Charcoal",
  },
];

const OccasionsSection = () => {
  return (
    <section id="occasions" className="section-padding bg-charcoal">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-sm font-display uppercase tracking-[0.3em] text-mint mb-4">
            Versatility
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
            All the occasions<br />at once
          </h2>
          <p className="text-lg text-primary-foreground/60 max-w-2xl mx-auto">
            One watch. Every moment. Swap bands to match your mood, your outfit, your life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {occasions.map((occ, i) => (
            <motion.div
              key={occ.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group p-8 rounded-2xl border border-primary-foreground/10 hover:border-mint/40 transition-all duration-500 hover:bg-primary-foreground/5"
            >
              <div className="w-12 h-12 rounded-xl bg-mint/10 flex items-center justify-center mb-6 group-hover:bg-mint/20 transition-colors">
                <occ.icon className="w-5 h-5 text-mint" />
              </div>
              <h3 className="text-lg font-display font-semibold text-primary-foreground mb-2">
                {occ.title}
              </h3>
              <p className="text-primary-foreground/50 text-sm leading-relaxed mb-4">
                {occ.description}
              </p>
              <p className="text-xs font-display uppercase tracking-wider text-mint">
                {occ.band}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OccasionsSection;
