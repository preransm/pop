import { motion } from "framer-motion";

const skills = {
  Languages: ["Java", "C", "Python", "HTML", "CSS", "JavaScript", "MySQL"],
  "Core CS": ["DSA", "OOP", "Operating Systems", "DBMS"],
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const SkillsSection = () => (
  <section id="skills" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
        <motion.p variants={fadeUp} custom={0} className="font-mono text-primary text-sm mb-2 tracking-widest uppercase">
          // Skills
        </motion.p>
        <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-4xl font-bold mb-12">
          Tech <span className="gradient-text">Stack</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">
          {Object.entries(skills).map(([category, items], catIdx) => (
            <motion.div key={category} variants={fadeUp} custom={catIdx + 2}>
              <h3 className="text-lg font-semibold text-primary font-mono mb-6">{">"} {category}</h3>
              <div className="flex flex-wrap gap-3">
                {items.map((skill, i) => (
                  <motion.span
                    key={skill}
                    variants={fadeUp}
                    custom={catIdx + i + 3}
                    className="px-4 py-2 rounded-lg glass font-mono text-sm text-foreground hover:border-primary/40 hover:text-primary hover:border-glow transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default SkillsSection;
