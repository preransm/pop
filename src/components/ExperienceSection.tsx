import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.5 } }),
};

const ExperienceSection = () => (
  <section id="experience" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
        <motion.p variants={fadeUp} custom={0} className="font-mono text-primary text-sm mb-2 tracking-widest uppercase">
          // Experience
        </motion.p>
        <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-4xl font-bold mb-12">
          Work <span className="gradient-text">Experience</span>
        </motion.h2>

        <motion.div
          variants={fadeUp}
          custom={2}
          className="glass rounded-xl p-8 hover:border-primary/30 transition-all duration-300 max-w-2xl"
        >
          <div className="flex items-start gap-4">
            <div className="w-4 h-4 rounded-full bg-primary border-glow mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold text-foreground">Software Developer</h3>
              <p className="text-primary font-mono text-sm mb-1">Legal Sakha</p>
              <p className="text-muted-foreground text-sm mb-4 font-mono">7 months · Ongoing</p>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Working as a software developer, contributing to building and maintaining
                applications that serve legal professionals with modern technology solutions.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default ExperienceSection;
