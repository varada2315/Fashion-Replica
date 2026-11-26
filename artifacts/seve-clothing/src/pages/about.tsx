import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

export default function About() {
  return (
    <div className="w-full min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative w-full h-[60vh] sm:h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop"
          alt="About SÈVE"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
            className="text-[11px] sm:text-xs uppercase tracking-widest mb-4 text-white/70"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-7xl font-serif italic"
          >
            Rooted in India
          </motion.h1>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 md:gap-24 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground mb-6">Founded 2019 · Mumbai</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif italic mb-6 sm:mb-8">The House of SÈVE</h2>
            <div className="space-y-5 text-muted-foreground text-sm sm:text-base leading-relaxed">
              <p>
                SÈVE was born in a small studio in Bandra, Mumbai, from a belief that India's extraordinary textile traditions deserve the same reverence as the ateliers of Paris or Milan.
              </p>
              <p>
                Founded by Priya Mehta — a graduate of NIFT Delhi and the Institut Français de la Mode — SÈVE bridges the gap between India's master craftspeople and the contemporary luxury wardrobe.
              </p>
              <p>
                We work directly with weaving clusters in Banaras, Pochampally, Kutch, and Kashmir, ensuring fair wages, transparent sourcing, and the preservation of dying craft forms for future generations.
              </p>
              <p>
                Every piece in our collection carries the fingerprints of the artisans who made it. We believe luxury is not about a logo — it's about the hours, the skill, and the story woven into every thread.
              </p>
            </div>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="aspect-[3/4] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1551163943-3f6a855d1153?q=80&w=900&auto=format&fit=crop"
              alt="Priya Mehta, Founder"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-24 bg-muted/30 px-4 sm:px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground text-center mb-12 sm:mb-16"
          >
            Our Pillars
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12">
            {[
              {
                title: "Craft First",
                desc: "We partner with over 200 artisan families across 12 Indian states. Their skill is the foundation of everything we make. We never compromise craft for cost.",
                icon: "🪡"
              },
              {
                title: "Ethical Luxury",
                desc: "Fair wages, safe working conditions, and artisan profit-sharing are non-negotiable at SÈVE. Luxury should feel good on every level — including your conscience.",
                icon: "⚖️"
              },
              {
                title: "Slow Fashion",
                desc: "We release two collections a year, made in limited quantities. We believe in buying less, buying better — pieces that will outlast trends by decades.",
                icon: "🌿"
              },
            ].map((value, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.8, delay: i * 0.2 } } }}
                className="text-center"
              >
                <div className="text-4xl mb-6">{value.icon}</div>
                <h3 className="font-serif italic text-lg sm:text-xl mb-4">{value.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Atelier */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="aspect-video overflow-hidden">
            <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1000&auto=format&fit=crop" alt="Mumbai Atelier" className="w-full h-full object-cover" />
          </div>
          <div className="aspect-video overflow-hidden">
            <img src="https://images.unsplash.com/photo-1523450001312-faa4e2e37f0f?q=80&w=1000&auto=format&fit=crop" alt="Craft Process" className="w-full h-full object-cover" />
          </div>
        </div>
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="text-center max-w-2xl mx-auto mt-12 sm:mt-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif italic mb-4 sm:mb-6">The Mumbai Atelier</h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Our 4,000 sq ft studio in Bandra Kurla Complex is where concept meets craft. Here, our in-house team of pattern makers, hand embroiderers, and draping specialists bring each collection to life — working side by side with the artisan communities we support across India.
          </p>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
