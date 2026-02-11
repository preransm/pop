import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navItems = ["About", "Skills", "Projects", "Experience", "Contact"];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-border/50" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#hero" className="text-xl font-bold gradient-text font-mono">
          {"<RBP />"}
        </a>
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300 font-mono"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="px-4 py-2 rounded-lg bg-primary/10 text-primary border border-primary/30 text-sm font-mono hover:bg-primary/20 hover:border-glow transition-all duration-300"
        >
          Say Hello
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
