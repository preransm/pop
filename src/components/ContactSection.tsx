import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.5 } }),
};

const ContactSection = () => (
  <section id="contact" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
        <motion.p variants={fadeUp} custom={0} className="font-mono text-primary text-sm mb-2 tracking-widest uppercase">
          // Contact
        </motion.p>
        <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-4xl font-bold mb-4">
          Let's <span className="gradient-text">Connect</span>
        </motion.h2>
        <motion.p variants={fadeUp} custom={2} className="text-muted-foreground mb-12 max-w-lg">
          Got a project in mind or just want to chat? Feel free to reach out.
        </motion.p>

        <div className="flex flex-col sm:flex-row gap-6">
          <motion.a
            variants={fadeUp}
            custom={3}
            href="mailto:rudreshbp831@gmail.com"
            className="glass rounded-xl p-6 flex items-center gap-4 hover:border-primary/30 hover:border-glow transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="text-foreground font-mono text-sm">rudreshbp831@gmail.com</p>
            </div>
          </motion.a>

          <motion.a
            variants={fadeUp}
            custom={4}
            href="tel:+917338240959"
            className="glass rounded-xl p-6 flex items-center gap-4 hover:border-primary/30 hover:border-glow transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="text-foreground font-mono text-sm">+91 7338240959</p>
            </div>
          </motion.a>
        </div>
      </motion.div>
    </div>

    {/* Footer */}
    <div className="max-w-6xl mx-auto mt-24 pt-8 border-t border-border/50">
      <p className="text-center text-muted-foreground text-sm font-mono">
        © 2026 Rudresh B P. Built with passion & code.
      </p>
    </div>
  </section>
);

export default ContactSection;
