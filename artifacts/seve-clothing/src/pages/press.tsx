import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const PRESS_FEATURES = [
  {
    publication: "Vogue India",
    issue: "October 2024",
    headline: "The Indian Label Redefining Quiet Luxury",
    excerpt: "SÈVE's Priya Mehta is doing what no one else has managed — making Indian craft cool without making it kitschy. Her Banarasi blazer alone is worth the pilgrimage to her Bandra studio.",
    img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800",
    category: "Feature"
  },
  {
    publication: "Harper's Bazaar India",
    issue: "August 2024",
    headline: "30 Under 30: Fashion's New Guard",
    excerpt: "Among the young designers reshaping Indian fashion, Priya Mehta stands apart for her refusal to choose between tradition and modernity. At SÈVE, these two worlds coexist beautifully.",
    img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800",
    category: "Awards"
  },
  {
    publication: "Elle India",
    issue: "June 2024",
    headline: "Handloom Heroes: The Labels Saving India's Weaving Traditions",
    excerpt: "SÈVE works directly with 200+ artisan families across India, bringing their craft to a global stage without diluting its cultural integrity. This is what sustainable fashion looks like.",
    img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=800",
    category: "Sustainability"
  },
  {
    publication: "Femina",
    issue: "March 2024",
    headline: "The Khadi Renaissance: From Gandhi to Runway",
    excerpt: "Priya Mehta's khadi blazer, featured in SÈVE's Winter collection, sparked a national conversation about the fabric Gandhi made iconic and the designers making it desirable again.",
    img: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?q=80&w=800",
    category: "Trend"
  },
  {
    publication: "Business of Fashion",
    issue: "January 2024",
    headline: "India's Luxury Moment: Why Global Fashion Needs to Pay Attention",
    excerpt: "Labels like SÈVE are proving that Indian luxury doesn't need to mimic Western codes. The brand's commitment to craft and storytelling sets a new benchmark for the entire region.",
    img: "https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=800",
    category: "Business"
  },
  {
    publication: "The Hindu Magazine",
    issue: "November 2023",
    headline: "Weaving New Stories: A Journey Through India's Textile Belt with SÈVE",
    excerpt: "We followed founder Priya Mehta on her research trip through Pochampally, Maheshwar, and Bhuj — witnessing first-hand how she translates dying craft into contemporary desire.",
    img: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?q=80&w=800",
    category: "Feature"
  },
];

const AS_SEEN_IN = ["Vogue India", "Harper's Bazaar", "Elle India", "Femina", "Business of Fashion", "The Hindu", "Architectural Digest", "India Today"];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Press() {
  return (
    <div className="w-full min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 sm:pt-32 pb-6 px-4 sm:px-6 md:px-12 max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground mb-3">In The News</p>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-serif italic mb-3">Press</h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-lg">
            Selected coverage from India's leading fashion and lifestyle publications.
          </p>
        </motion.div>
      </div>

      {/* As Seen In */}
      <section className="py-10 sm:py-12 border-y border-border overflow-hidden">
        <div className="flex gap-10 sm:gap-12 items-center animate-[marquee_20s_linear_infinite] whitespace-nowrap px-4 sm:px-8">
          {[...AS_SEEN_IN, ...AS_SEEN_IN].map((pub, i) => (
            <span key={i} className="text-[11px] sm:text-sm uppercase tracking-widest text-muted-foreground flex-shrink-0 font-medium">{pub}</span>
          ))}
        </div>
      </section>

      {/* Press Grid */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {PRESS_FEATURES.map((item, i) => (
            <motion.article
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { duration: 0.6, delay: (i % 3) * 0.1 } } }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden mb-6 bg-muted">
                <img
                  src={item.img}
                  alt={item.headline}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] sm:text-[10px] uppercase tracking-widest px-2 py-0.5 bg-foreground/5 text-muted-foreground">{item.category}</span>
                  <span className="text-[11px] sm:text-[10px] text-muted-foreground">{item.issue}</span>
                </div>
                <p className="text-[11px] sm:text-xs uppercase tracking-widest font-semibold">{item.publication}</p>
                <h3 className="font-serif italic text-base sm:text-lg leading-snug group-hover:text-muted-foreground transition-colors">{item.headline}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed line-clamp-3">{item.excerpt}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Press Contact */}
      <section className="py-16 sm:py-20 bg-muted/30 px-4 sm:px-6 text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-serif italic mb-4">Press Enquiries</h2>
          <p className="text-sm sm:text-base text-muted-foreground mb-6">For press samples, interviews, and media partnerships:</p>
          <a href="mailto:press@seveindia.com" className="text-sm sm:text-base border-b border-foreground pb-1 hover:opacity-70 transition-opacity">
            press@seveindia.com
          </a>
          <p className="text-[11px] sm:text-xs text-muted-foreground mt-4">Response within 48 hours · Mumbai, India</p>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
