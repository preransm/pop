import { motion } from "framer-motion";

const projects = [
  {
    title: "Weather Forecasting App",
    description: "A sophisticated application designed to predict future weather conditions based on historical data with accurate and reliable forecasts.",
    tags: ["HTML", "CSS", "JavaScript"],
    icon: "🌦️",
  },
  {
    title: "Inventory Management System",
    description: "A comprehensive web application designed to streamline inventory management for businesses of all sizes.",
    tags: ["Python", "MySQL", "Web"],
    icon: "📦",
  },
  {
    title: "Pattern Prediction Game",
    description: "An application developed in C aimed at analyzing and predicting patterns within datasets — a game to sharpen your mind.",
    tags: ["C", "Algorithms"],
    icon: "🧩",
  },
  {
    title: "Accident Alert System",
    description: "An innovative project enhancing road safety by leveraging technology to detect and respond to accidents in real-time.",
    tags: ["IoT", "Python"],
    icon: "🚨",
  },
  {
    title: "Multi-Game Platform",
    description: "Smooth navigation between games using a unified interface and object-oriented design with focus on gameplay mechanics.",
    tags: ["Python", "OOP"],
    icon: "🎮",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const ProjectsSection = () => (
  <section id="projects" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <motion.p variants={fadeUp} custom={0} className="font-mono text-primary text-sm mb-2 tracking-widest uppercase">
          // Projects
        </motion.p>
        <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-4xl font-bold mb-12">
          Featured <span className="gradient-text">Work</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              variants={fadeUp}
              custom={i + 2}
              whileHover={{ y: -6 }}
              className="glass rounded-xl p-6 group hover:border-primary/30 hover:border-glow transition-all duration-300 flex flex-col"
            >
              <span className="text-3xl mb-4">{project.icon}</span>
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 rounded bg-secondary text-secondary-foreground text-xs font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default ProjectsSection;
