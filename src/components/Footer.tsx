import { Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-charcoal section-padding py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-primary-foreground">Hit'n Roll</h3>
            <p className="text-sm text-primary-foreground/50 leading-relaxed">
              Take Your Time.<br />
              The smartwatch that fits your life.
            </p>
          </div>

          {[
            { title: "Members 3ºH", links: [
              {label: "Dmitri Yukio Fuschi Kogake", href: "#"}, 
              {label: "Giovanna Pereira da Rosa Nascimento", href: "#"}, 
              {label: "Giovanne Antony Bahia Torquato", href: "#"}, 
              {label: "Júlia Penna Mattos", href: "#"}, 
              {label: "Pedro Eduardo Nascimento Andrade", href: "#"}, 
              {label: "Sofia Rodrigues Santana", href: "#"}
            ] },
            { title: "Tasks", links: [
              {label: "GitHub", href: "https://github.com/GiovannaRosaN/watch-brand-site.git"}, 
              {label: "Render", href: "link_do_render.com"}, 
              {label: "Folder", href: "Link-do-canva-aqui.com"}
            ] },
            { title: "Support", links: [
              {label: "FAQ", href: "#"}, 
              {label: "Shipping", href: "#"}, 
              {label: "Returns", href: "#"}, 
              {labrl: "Contact", href: "#"}
            ] },
          ].map((col) => (
            <div key={col.title} className="space-y-4">
              <h4 className="font-display text-sm font-semibold text-primary-foreground uppercase tracking-wider">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-sm text-primary-foreground/40 hover:text-mint transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/30">
            © 2026 Hit'n Roll. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[Instagram, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="text-primary-foreground/30 hover:text-mint transition-colors duration-300">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
