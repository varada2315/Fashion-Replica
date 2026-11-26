import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useCart, Product } from "@/context/CartContext";

const PRODUCTS: Product[] = [
  { id: 1, name: "Chanderi Silk Kurta", category: "Kurtas", price: "₹8,500", priceNum: 8500, img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800", description: "Handwoven Chanderi silk from Madhya Pradesh, featuring traditional butis and a contemporary silhouette. Finished with delicate hand-embroidery at our Mumbai atelier.", sizes: ["XS","S","M","L","XL"] },
  { id: 2, name: "Bandhani Wrap Dress", category: "Dresses", price: "₹12,000", priceNum: 12000, img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800", description: "Authentic Rajasthani bandhani tie-dye on finest georgette. Each piece is unique — no two are alike.", sizes: ["XS","S","M","L","XL"] },
  { id: 3, name: "Structured Khadi Blazer", category: "Tailoring", price: "₹18,500", priceNum: 18500, img: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?q=80&w=800", description: "Handspun khadi woven in Gujarat, tailored into a precision structured blazer. An homage to Gandhi's fabric reimagined for the modern wardrobe.", sizes: ["XS","S","M","L","XL"] },
  { id: 4, name: "Ikat Palazzo Set", category: "Co-ords", price: "₹14,200", priceNum: 14200, img: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?q=80&w=800", description: "Double ikat from Pochampally, Telangana. The geometric precision of these patterns takes master weavers over 10 days to produce.", sizes: ["XS","S","M","L","XL"] },
  { id: 5, name: "Banarasi Tissue Saree", category: "Sarees", price: "₹32,000", priceNum: 32000, img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=800", description: "Pure gold zari woven Banarasi tissue saree with intricate mughal floral motifs. Crafted by master weavers of Varanasi.", sizes: ["Free Size"] },
  { id: 6, name: "Kashmiri Pashmina Shawl", category: "Accessories", price: "₹24,000", priceNum: 24000, img: "https://images.unsplash.com/photo-1584736286279-5d85a96e67e1?q=80&w=800", description: "Authentic Grade A Pashmina from Ladakhi Changthangi goats. Hand-embroidered sozni work by artisans of the Kashmir valley.", sizes: ["One Size"] },
  { id: 7, name: "Mulmul Linen Kurta Set", category: "Kurtas", price: "₹6,800", priceNum: 6800, img: "https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=800", description: "Lightweight mulmul cotton perfect for Indian summers. Pair with matching palazzo for a complete look.", sizes: ["XS","S","M","L","XL","XXL"] },
  { id: 8, name: "Phulkari Embroidered Cape", category: "Outerwear", price: "₹16,500", priceNum: 16500, img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800", description: "Traditional Punjabi phulkari embroidery meets contemporary cape silhouette. Each stitch placed by hand by artisans from Patiala.", sizes: ["XS","S","M","L","XL"] },
  { id: 9, name: "Kalamkari Print Maxi", category: "Dresses", price: "₹9,200", priceNum: 9200, img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800", description: "Hand-painted Kalamkari art from Andhra Pradesh on a flowing maxi silhouette. Each motif tells a story from Hindu mythology.", sizes: ["XS","S","M","L","XL"] },
  { id: 10, name: "Emerald Tailored Pant", category: "Kids", price: "₹4,800", priceNum: 4800, img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800", description: "Tailored emerald cotton with a soft lining and gentle taper. Designed for easy movement and all-day comfort.", sizes: ["2Y","3Y","4Y","5Y","6Y","7Y","8Y","9Y","10Y","11Y","12Y"] },
  { id: 11, name: "Green Tee Set", category: "Men", price: "₹2,400", priceNum: 2400, img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800", description: "Soft cotton set designed for all-day ease.", sizes: ["S","M","L","XL","XXL"] },
  { id: 12, name: "Grey Set", category: "Men", price: "₹2,900", priceNum: 2900, img: "https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=800", description: "Everyday essentials in soft grey cotton.", sizes: ["S","M","L","XL","XXL"] },
  { id: 13, name: "Grey Essentials", category: "Men", price: "₹3,600", priceNum: 3600, img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800", description: "Everyday grey essentials for men in breathable cotton.", sizes: ["S","M","L","XL","XXL"] },
];

const CATEGORIES = ["All", "Kurtas", "Dresses", "Sarees", "Co-ords", "Tailoring", "Outerwear", "Accessories", "Kids", "Men"];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Collection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { setSelectedProduct } = useCart();

  const filtered = activeCategory === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="w-full min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 sm:pt-28 pb-6 px-4 sm:px-6 md:px-12 max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground mb-3">SÈVE India</p>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-serif italic mb-3">The Collection</h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-lg">
            A curated edit celebrating India's extraordinary textile heritage — from the looms of Banaras to the embroidery traditions of Kashmir.
          </p>
        </motion.div>
      </div>

      <div className="px-4 sm:px-6 md:px-12 max-w-[1400px] mx-auto mb-10 sm:mb-12">
        <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-2 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[11px] sm:text-xs uppercase tracking-widest whitespace-nowrap pb-2 border-b-2 transition-colors ${
                activeCategory === cat ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 sm:px-6 md:px-12 max-w-[1400px] mx-auto pb-20 sm:pb-24">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 sm:gap-x-8 gap-y-12 sm:gap-y-16"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {filtered.map((product) => (
            <motion.div
              key={product.id}
              variants={fadeUp}
              className="group cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="relative aspect-[3/4] mb-5 overflow-hidden bg-muted">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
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
                <span className="text-sm font-medium">{product.price}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
