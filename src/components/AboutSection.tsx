import { motion } from "framer-motion";

const about = {
  education: [
    { institution: "BNMIT, Bengaluru", degree: "B.E in Information Science & Engineering", year: "2022–2026", detail: "CGPA: 8.45" },
    { institution: "Presidency PU College", degree: "12th – PCMB", year: "2020–2022", detail: "90.5%" },
  ],
  certifications: ["Amazon AWS Foundation", "Automation in UiPath Studio"],
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.5 } }),
};

const AboutSection = () => (
  <section id="about" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
        <motion.p variants={fadeUp} custom={0} className="font-mono text-primary text-sm mb-2 tracking-widest uppercase">
          // About Me
        </motion.p>
        <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-4xl font-bold mb-12">
          Education & <span className="gradient-text">Background</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-primary font-mono mb-4">{">"} Education</h3>
            {about.education.map((edu, i) => (
              <motion.div
                key={edu.institution}
                variants={fadeUp}
                custom={i + 2}
                className="glass rounded-xl p-6 hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-foreground">{edu.institution}</h4>
                  <span className="font-mono text-xs text-primary">{edu.year}</span>
                </div>
                <p className="text-muted-foreground text-sm">{edu.degree}</p>
                <p className="text-primary text-sm font-mono mt-1">{edu.detail}</p>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-primary font-mono mb-4">{">"} Certifications</h3>
            {about.certifications.map((cert, i) => (
              <motion.div
                key={cert}
                variants={fadeUp}
                custom={i + 2}
                className="glass rounded-xl p-6 hover:border-primary/30 transition-all duration-300 flex items-center gap-4"
              >
                <div className="w-3 h-3 rounded-full bg-primary border-glow flex-shrink-0" />
                <p className="text-foreground">{cert}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
