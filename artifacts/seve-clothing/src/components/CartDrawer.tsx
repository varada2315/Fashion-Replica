import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, cartTotal, setIsPaymentOpen } = useCart();

  const handleCheckout = () => {
    setIsCartOpen(false);
    setTimeout(() => setIsPaymentOpen(true), 200);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm"
            onClick={() => setIsCartOpen(false)}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 h-full w-full max-w-md z-[110] bg-background flex flex-col shadow-2xl"
          >
            <div className="flex justify-between items-center px-5 sm:px-8 py-5 sm:py-6 border-b border-border">
              <h2 className="text-sm uppercase tracking-[0.2em] font-medium">Your Bag ({cart.reduce((s,i) => s + i.quantity, 0)})</h2>
              <button onClick={() => setIsCartOpen(false)} className="hover:opacity-60 transition-opacity">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-5 sm:py-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-6">
                  <ShoppingBag className="w-12 h-12 text-muted-foreground/40" />
                  <div>
                    <p className="font-serif italic text-lg mb-2">Your bag is empty</p>
                    <p className="text-sm text-muted-foreground">Discover our curated collections</p>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="text-xs uppercase tracking-[0.2em] border-b border-foreground pb-1 hover:opacity-70 transition-opacity"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-8">
                  {cart.map((item, idx) => (
                    <div key={`${item.id}-${item.selectedSize}`} className="flex gap-5">
                      <div className="w-20 h-24 bg-muted flex-shrink-0 overflow-hidden">
                        <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{item.category}</p>
                          <h3 className="font-serif text-base">{item.name}</h3>
                          <p className="text-xs text-muted-foreground mt-1">Size: {item.selectedSize} · Qty: {item.quantity}</p>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{item.price}</span>
                          <button
                            onClick={() => removeFromCart(item.id, item.selectedSize)}
                            className="text-muted-foreground hover:text-foreground transition-colors p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="px-5 sm:px-8 py-5 sm:py-6 border-t border-border space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-green-600 text-xs">Free within India</span>
                </div>
                <div className="flex justify-between font-medium border-t border-border pt-4">
                  <span>Total</span>
                  <span>₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full bg-foreground text-background py-4 text-xs uppercase tracking-[0.2em] hover:bg-foreground/80 transition-colors"
                >
                  Proceed to Purchase
                </button>
                <p className="text-center text-xs text-muted-foreground">Secure checkout · Free returns</p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
