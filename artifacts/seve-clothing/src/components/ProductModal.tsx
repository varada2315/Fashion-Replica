import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag } from "lucide-react";
import { useCart, Product } from "@/context/CartContext";

export function ProductModal() {
  const { selectedProduct, setSelectedProduct, addToCart, setIsCartOpen } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [added, setAdded] = useState(false);

  const sizes = selectedProduct?.sizes || ["XS", "S", "M", "L", "XL"];

  const handleClose = () => {
    setSelectedProduct(null);
    setSelectedSize("");
    setAdded(false);
  };

  const handleAddToCart = () => {
    if (!selectedProduct || !selectedSize) return;
    addToCart(selectedProduct, selectedSize);
    setAdded(true);
    setTimeout(() => {
      handleClose();
      setIsCartOpen(true);
    }, 800);
  };

  return (
    <AnimatePresence>
      {selectedProduct && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-4"
          >
            <div className="bg-background w-full max-w-3xl max-h-[90vh] overflow-auto rounded-none shadow-2xl">
              <div className="grid grid-cols-1 sm:grid-cols-2">
                <div className="aspect-[3/4] sm:aspect-auto sm:h-full relative overflow-hidden bg-muted min-h-[300px]">
                  <img
                    src={selectedProduct.img}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <p className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground mb-2">{selectedProduct.category}</p>
                        <h2 className="text-2xl md:text-3xl font-serif italic">{selectedProduct.name}</h2>
                      </div>
                      <button onClick={handleClose} className="hover:opacity-60 transition-opacity p-1 -mr-1 -mt-1">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <p className="text-2xl font-serif mb-6">{selectedProduct.price}</p>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                      {selectedProduct.description || "A refined piece crafted from the finest Indian textiles, blending traditional artisanship with contemporary silhouettes. Each garment is individually hand-finished at our Mumbai atelier."}
                    </p>

                    <div className="mb-8">
                      <p className="text-[11px] sm:text-xs uppercase tracking-widest font-medium mb-4">Select Size</p>
                      <div className="flex gap-3 flex-wrap">
                        {sizes.map((s) => (
                          <button
                            key={s}
                            onClick={() => setSelectedSize(s)}
                            className={`w-10 h-10 text-xs border transition-all ${
                              selectedSize === s
                                ? "bg-foreground text-background border-foreground"
                                : "border-border hover:border-foreground"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                      {!selectedSize && (
                        <p className="text-[11px] sm:text-xs text-muted-foreground mt-2">Please select a size</p>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    disabled={!selectedSize}
                    className={`w-full py-4 text-[11px] sm:text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all duration-300 ${
                      added
                        ? "bg-green-700 text-white"
                        : selectedSize
                        ? "bg-foreground text-background hover:bg-foreground/80"
                        : "bg-muted text-muted-foreground cursor-not-allowed"
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {added ? "Added to Bag!" : "Add to Bag"}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
