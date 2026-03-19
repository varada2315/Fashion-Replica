import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-background selection:bg-foreground selection:text-background">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="relative w-full h-[90vh] sm:h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0 bg-foreground">
            {/* landing page hero fashion editorial cinematic lighting */}
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
              alt="Ethereal Collection" 
              className="w-full h-full object-cover opacity-80 scale-105 transform origin-center animate-[subtle-zoom_20s_ease-out_forwards]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center mt-20 text-center px-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="mb-8 w-16 h-16 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer group"
            >
              <Play className="w-5 h-5 text-white ml-1 group-hover:scale-110 transition-transform" />
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-6xl md:text-8xl lg:text-[10rem] font-serif text-white tracking-widest uppercase mb-12"
            >
              Ethereal
            </motion.h1>
            
            <motion.a 
              href="#shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-white text-xs uppercase tracking-[0.2em] border-b border-white/50 pb-1 hover:border-white transition-colors"
            >
              Explore Collection
            </motion.a>
          </div>
        </section>

        {/* EDITORIAL FEATURE - STRUCTURED WOOL */}
        <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden group"
            >
              {/* editorial fashion outerwear coat */}
              <img 
                src="https://pixabay.com/get/gc6945bede73976dcc4c5121fc71238a84a40469801be9519842217eab6de37a5c73c0491b88722acf5cc4a412e9c0caabe960b0cb56a1caf6fab7c6a275f1b1c_1280.jpg" 
                alt="Structured Wool Coat" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="flex flex-col items-start justify-center max-w-md"
            >
              <h2 className="text-4xl md:text-5xl font-serif italic mb-6 text-foreground">
                Structured Wool
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-10 text-sm md:text-base">
                Discover our latest curation of architectural silhouettes tailored from pristine virgin wool. A balance of rigid form and yielding comfort designed for the modern metropolitan.
              </p>
              <a 
                href="#shop"
                className="text-xs uppercase tracking-[0.2em] font-medium border-b border-foreground/30 pb-1 hover:border-foreground transition-colors"
              >
                Shop Outerwear
              </a>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center mt-24 md:mt-40">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="flex flex-col items-start justify-center max-w-md order-2 md:order-1 md:ml-auto"
            >
              <h2 className="text-4xl md:text-5xl font-serif italic mb-6 text-foreground">
                Delicate Details
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-10 text-sm md:text-base">
                Intricate pleats and sheer panels create a dialogue between concealment and revelation. Pieces that move like poetry, requiring masterful craftsmanship to execute.
              </p>
              <a 
                href="#shop"
                className="text-xs uppercase tracking-[0.2em] font-medium border-b border-foreground/30 pb-1 hover:border-foreground transition-colors"
              >
                Shop Blouses
              </a>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden group order-1 md:order-2"
            >
              {/* editorial fashion sheer blouse detail */}
              <img 
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" 
                alt="Delicate Blouse Detail" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
            </motion.div>
          </div>
        </section>

        {/* FLUID MOTION WIDE BANNER */}
        <section className="w-full relative h-[60vh] md:h-[80vh] overflow-hidden">
          {/* wide editorial landscape fashion motion */}
          <img 
            src="https://pixabay.com/get/gee188569a6a483f3827050d31b81291d187d8a13738e8c9d720cafc555f25e60c44adb18735d38a34c0a2883964c0ee4356c468923be7746abe0771ff645b0b3_1280.jpg" 
            alt="Fluid Motion" 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-black/20" />
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
          >
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif italic text-white mb-8">
              Fluid Motion
            </h2>
            <a 
              href="#shop"
              className="text-white text-xs uppercase tracking-[0.2em] border-b border-white/50 pb-1 hover:border-white transition-colors"
            >
              View Campaign
            </a>
          </motion.div>
        </section>

        {/* SELECTED PIECES - ASYMMETRIC GRID */}
        <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1400px] mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-end mb-16 gap-6">
            <h2 className="text-3xl md:text-4xl font-serif uppercase tracking-widest">Selected Pieces</h2>
            <a 
              href="#collection"
              className="text-xs uppercase tracking-[0.2em] font-medium border-b border-foreground/30 pb-1 hover:border-foreground transition-colors shrink-0"
            >
              View All
            </a>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
          >
            {[
              { name: "Pure Blanc Blazer", category: "Tailoring", price: "€450", img: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?q=80&w=800" },
              { name: "Sculptor Knit", category: "Knitwear", price: "€290", img: "https://images.unsplash.com/photo-1591369822096-11115560b263?q=80&w=800", offset: true },
              { name: "Autumn Dusk Coat", category: "Outerwear", price: "€850", img: "https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=800" },
              { name: "Noir Silk Trousers", category: "Bottoms", price: "€320", img: "https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?q=80&w=800" },
              { name: "Linen Overlay", category: "Tops", price: "€180", img: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?q=80&w=800", offset: true },
              { name: "Merino V-Neck", category: "Knitwear", price: "€240", img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800" },
            ].map((product, idx) => (
              <motion.div 
                key={idx} 
                variants={fadeUp}
                className={`group cursor-pointer ${product.offset ? 'lg:mt-24' : ''}`}
              >
                <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-muted">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-lg mb-1">{product.name}</h3>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">{product.category}</p>
                  </div>
                  <span className="text-sm">{product.price}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* QUOTE BANNER */}
        <section className="w-full py-32 bg-accent text-accent-foreground text-center px-4 relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative z-10"
          >
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif italic max-w-4xl mx-auto leading-tight">
              "Form follows emotion. Clothes should feel as profound as they look."
            </h2>
            <p className="mt-8 text-xs uppercase tracking-widest font-semibold">— THE FOUNDER</p>
          </motion.div>
          
          {/* Decorative faint background texture/pattern could go here */}
        </section>

        {/* EDITORIAL BLOG */}
        <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1400px] mx-auto border-b border-border">
          <h2 className="text-center text-xs uppercase tracking-[0.2em] font-medium mb-16 text-muted-foreground">The Journal</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
            <motion.article 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden mb-8">
                {/* editorial behind the scenes fashion */}
                <img 
                  src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200&auto=format&fit=crop" 
                  alt="Paris Behind the Scenes" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="text-2xl md:text-3xl font-serif italic mb-4">Paris: Behind the Scenes</h3>
              <p className="text-muted-foreground text-sm mb-6 line-clamp-2">
                A glimpse into our 8th arrondissement atelier, where our master tailors spend countless hours bringing the new Spring collection from sketches to reality.
              </p>
              <span className="text-xs uppercase tracking-widest border-b border-foreground/30 pb-1 group-hover:border-foreground transition-colors inline-block">
                Read Story
              </span>
            </motion.article>

            <motion.article 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden mb-8">
                {/* editorial linen fabric texture fashion */}
                <img 
                  src="https://images.unsplash.com/photo-1523450001312-faa4e2e37f0f?q=80&w=1200&auto=format&fit=crop" 
                  alt="The Art of Linen" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="text-2xl md:text-3xl font-serif italic mb-4">The Art of Sourced Linen</h3>
              <p className="text-muted-foreground text-sm mb-6 line-clamp-2">
                Traveling to the heart of Normandy to source the world's finest flax fibers. Understanding why true luxury begins with the raw material.
              </p>
              <span className="text-xs uppercase tracking-widest border-b border-foreground/30 pb-1 group-hover:border-foreground transition-colors inline-block">
                Read Story
              </span>
            </motion.article>
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className="py-32 px-4 text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Join The Atelier</h2>
            <p className="text-muted-foreground text-sm mb-12">
              Subscribe to receive updates on new arrivals, exclusive events, and journal entries.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 bg-transparent border-b border-border py-3 px-2 focus:outline-none focus:border-foreground transition-colors text-sm"
                required
              />
              <button 
                type="submit"
                className="text-xs uppercase tracking-[0.2em] px-6 py-3 bg-foreground text-background hover:bg-foreground/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
