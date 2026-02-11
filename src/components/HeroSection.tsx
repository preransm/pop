import { motion } from "framer-motion";
import profileImg from "@/assets/profile.png";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 pt-20">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left"
        >
          <p className="font-mono text-primary text-sm mb-4 tracking-widest uppercase">
            // Hello, I'm
          </p>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
            Rudresh <span className="gradient-text">B P</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-2">
            Software Developer & CS Engineer
          </p>
          <p className="text-muted-foreground max-w-lg mb-8 leading-relaxed">
            Building creative solutions with code. Currently pursuing B.E in Information Science
            at BNMIT, Bengaluru — passionate about full-stack development, algorithms, and turning
            ideas into reality.
          </p>
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:border-glow-strong transition-all duration-300"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg border border-border text-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-primary/30 border-glow animate-float">
            <img
              src={profileImg}
              alt="Rudresh B P"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -inset-4 rounded-full border border-primary/10 animate-[spin_20s_linear_infinite]" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-8 rounded-full border-2 border-primary/40 flex justify-center">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 bg-primary rounded-full mt-1"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
