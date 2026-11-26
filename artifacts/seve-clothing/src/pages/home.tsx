import { motion, type Variants } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useCart, Product } from "@/context/CartContext";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const HOME_PRODUCTS: Product[] = [
  { id: 1, name: "Pure Blanc Blazer", category: "Tailoring", price: "₹18,500", priceNum: 18500, img: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?q=80&w=800", description: "Handspun khadi woven in Gujarat, tailored into a precision structured blazer. An homage to India's weaving tradition reimagined for the modern wardrobe.", sizes: ["XS","S","M","L","XL"] },
  { id: 2, name: "Sculptor Knit", category: "Knitwear", price: "₹12,000", priceNum: 12000, img: "https://images.unsplash.com/photo-1584736286279-5d85a96e67e1?q=80&w=800", description: "Merino wool sourced from Himachal Pradesh highlands, hand-knit by artisans in the Kullu valley into a sculptural contemporary silhouette.", sizes: ["XS","S","M","L","XL"] },
  { id: 3, name: "Autumn Dusk Coat", category: "Outerwear", price: "₹34,000", priceNum: 34000, img: "https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=800", description: "A sweeping overcoat in burnished caramel wool-silk blend, lined in pure Kanjivaram silk. Tailored at our Mumbai atelier for an architectural silhouette.", sizes: ["XS","S","M","L","XL"] },
  { id: 4, name: "Noir Silk Trousers", category: "Bottoms", price: "₹13,000", priceNum: 13000, img: "https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?q=80&w=800", description: "Pure Mysore silk in midnight black, cut with a wide-leg drape that echoes the ease of traditional Indian dress reinterpreted for the contemporary wardrobe.", sizes: ["XS","S","M","L","XL"] },
  { id: 5, name: "Linen Overlay", category: "Tops", price: "₹7,200", priceNum: 7200, img: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?q=80&w=800", description: "Handloomed linen from Bhagalpur — the 'City of Silk' — shaped into a layered overlay top that moves like air in the Indian summer.", sizes: ["XS","S","M","L","XL"] },
  { id: 6, name: "Merino V-Neck", category: "Knitwear", price: "₹9,800", priceNum: 9800, img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800", description: "Superfine merino wool in a classic V-neck silhouette, finished with hand-stitched details at our Mumbai studio. Enduringly simple, enduringly refined.", sizes: ["XS","S","M","L","XL"] },
];

export default function Home() {
  const { setSelectedProduct } = useCart();

  return (
    <div className="w-full min-h-screen bg-background selection:bg-foreground selection:text-background">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="relative w-full h-[75vh] sm:h-[90vh] md:h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0 bg-foreground">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
              alt="Ethereal Collection"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] font-serif text-white tracking-[0.12em] sm:tracking-[0.18em] uppercase mb-8 sm:mb-12 leading-none"
            >
              Ethereal
            </motion.h1>

            <motion.a
              href="#shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="text-white text-[11px] sm:text-xs uppercase tracking-[0.2em] border-b border-white/50 pb-1 hover:border-white transition-colors"
            >
              Explore Collection
            </motion.a>
          </div>
        </section>

        {/* EDITORIAL FEATURE - STRUCTURED WOOL */}
        <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-24 items-center">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
              className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden group"
            >
              <img
                src="https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?q=80&w=900&auto=format&fit=crop"
                alt="Structured Wool"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
              className="flex flex-col items-start justify-center max-w-md"
            >
              <p className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground mb-4">New Arrival</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif italic mb-6 text-foreground">Structured<br />Wool</h2>
              <p className="text-muted-foreground leading-relaxed mb-8 sm:mb-10 text-sm sm:text-base">
                Architectural silhouettes tailored from handspun Indian wool. A balance of rigid form and yielding comfort, crafted for the modern Indian wardrobe.
              </p>
              <a href="/collection" className="text-[11px] sm:text-xs uppercase tracking-[0.2em] font-medium border-b border-foreground/30 pb-1 hover:border-foreground transition-colors">
                Shop Outerwear
              </a>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-24 items-center mt-20 sm:mt-24 md:mt-40">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
              className="flex flex-col items-start justify-center max-w-md order-2 md:order-1 md:ml-auto"
            >
              <p className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground mb-4">The Craft Edit</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif italic mb-6 text-foreground">Delicate<br />Details</h2>
              <p className="text-muted-foreground leading-relaxed mb-8 sm:mb-10 text-sm sm:text-base">
                Intricate hand-embroidery from our Lucknow chikankari artisans — each piece requiring over 40 hours of careful needlework to complete.
              </p>
              <a href="/collection" className="text-[11px] sm:text-xs uppercase tracking-[0.2em] font-medium border-b border-foreground/30 pb-1 hover:border-foreground transition-colors">
                Shop The Edit
              </a>
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
              className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden group order-1 md:order-2"
            >
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop"
                alt="Delicate Details"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
            </motion.div>
          </div>
        </section>

        {/* FLUID MOTION WIDE BANNER */}
        <section className="w-full relative h-[45vh] sm:h-[60vh] md:h-[80vh] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop"
            alt="Fluid Motion"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/30" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
          >
            <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-serif italic text-white mb-6 sm:mb-8">Fluid Motion</h2>
            <a href="/collection" className="text-white text-[11px] sm:text-xs uppercase tracking-[0.2em] border-b border-white/50 pb-1 hover:border-white transition-colors">
              View Campaign
            </a>
          </motion.div>
        </section>

        {/* SELECTED PIECES */}
        <section id="shop" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 max-w-[1400px] mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-end mb-12 sm:mb-16 gap-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif uppercase tracking-widest">Selected Pieces</h2>
            <a href="/collection" className="text-[11px] sm:text-xs uppercase tracking-[0.2em] font-medium border-b border-foreground/30 pb-1 hover:border-foreground transition-colors shrink-0">
              View All Pieces
            </a>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 sm:gap-x-8 gap-y-12 sm:gap-y-16"
          >
            {HOME_PRODUCTS.map((product, idx) => (
              <motion.div
                key={product.id}
                variants={fadeUp}
                className={`group cursor-pointer ${idx === 1 || idx === 4 ? "lg:mt-24" : ""}`}
                onClick={() => setSelectedProduct(product)}
              >
                <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-muted">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-background/90 py-3 px-4 translate-y-0 sm:translate-y-full sm:group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-[11px] sm:text-xs uppercase tracking-widest text-center">Quick View</p>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-base sm:text-lg mb-1">{product.name}</h3>
                    <p className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground">{product.category}</p>
                  </div>
                  <span className="text-sm">{product.price}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* QUOTE BANNER */}
        <section className="w-full py-20 sm:py-28 md:py-32 bg-accent text-accent-foreground text-center px-4 relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative z-10"
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif italic max-w-4xl mx-auto leading-tight">
              Form Follows Emotion
            </h2>
            <p className="mt-6 sm:mt-8 text-[11px] sm:text-xs uppercase tracking-widest font-semibold opacity-80">— SÈVE, Founded in Mumbai</p>
          </motion.div>
        </section>

        {/* EDITORIAL BLOG */}
        <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 max-w-[1400px] mx-auto border-b border-border">
          <h2 className="text-center text-[11px] sm:text-xs uppercase tracking-[0.2em] font-medium mb-12 sm:mb-16 text-muted-foreground">The Journal</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 lg:gap-24">
            <motion.article
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden mb-6 sm:mb-8">
                <img
                  src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200&auto=format&fit=crop"
                  alt="Mumbai: Behind the Scenes"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <p className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground mb-3">Studio Notes</p>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-serif italic mb-3 sm:mb-4">Mumbai: Behind the Scenes</h3>
              <p className="text-muted-foreground text-sm sm:text-base mb-6 line-clamp-2">
                A glimpse inside our Bandra Kurla atelier, where our master tailors spend countless hours bringing the new collection from sketch to reality.
              </p>
              <span className="text-[11px] sm:text-xs uppercase tracking-widest border-b border-foreground/30 pb-1 group-hover:border-foreground transition-colors inline-block">
                Read Story
              </span>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden mb-6 sm:mb-8">
                <img
                  src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=1200&auto=format&fit=crop"
                  alt="The Art of Linen"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <p className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground mb-3">Craft Heritage</p>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-serif italic mb-3 sm:mb-4">The Art of Bhagalpur Linen</h3>
              <p className="text-muted-foreground text-sm sm:text-base mb-6 line-clamp-2">
                Traveling to Bihar's 'City of Silk' to source the world's finest handloomed linen — and the master weavers keeping this ancient craft alive.
              </p>
              <span className="text-[11px] sm:text-xs uppercase tracking-widest border-b border-foreground/30 pb-1 group-hover:border-foreground transition-colors inline-block">
                Read Story
              </span>
            </motion.article>
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className="py-20 sm:py-28 md:py-32 px-4 text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-4 sm:mb-6">Join The Atelier</h2>
            <p className="text-muted-foreground text-sm sm:text-base mb-8 sm:mb-12">
              Subscribe to receive updates on new arrivals, exclusive events, and journal entries. Pan India delivery available.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 bg-transparent border-b border-border py-3 px-2 focus:outline-none focus:border-foreground transition-colors text-base sm:text-sm"
                required
              />
              <button
                type="submit"
                className="text-[11px] sm:text-xs uppercase tracking-[0.2em] px-6 py-3 bg-foreground text-background hover:bg-foreground/90 transition-colors"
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
