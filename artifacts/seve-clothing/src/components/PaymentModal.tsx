import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useCart } from "@/context/CartContext";

type Step = "method" | "details" | "confirm" | "success";
type Method = "upi" | "card" | "netbanking" | "cod" | "";

const UPI_APPS = [
  { name: "Google Pay", color: "#4285F4", abbr: "GPay" },
  { name: "PhonePe", color: "#6739B7", abbr: "PhPe" },
  { name: "Paytm", color: "#00BAF2", abbr: "Paytm" },
  { name: "BHIM UPI", color: "#FF6B00", abbr: "BHIM" },
];

const BANKS = ["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak Mahindra", "Punjab National Bank"];

export function PaymentModal() {
  const { isPaymentOpen, setIsPaymentOpen, cart, cartTotal, clearCart, setIsCartOpen } = useCart();
  const [step, setStep] = useState<Step>("method");
  const [method, setMethod] = useState<Method>("");
  const [upiApp, setUpiApp] = useState("");
  const [upiId, setUpiId] = useState("");
  const [selectedBank, setSelectedBank] = useState("");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setIsPaymentOpen(false);
    setTimeout(() => {
      setStep("method");
      setMethod("");
      setUpiApp("");
      setUpiId("");
      setSelectedBank("");
      setCard({ number: "", name: "", expiry: "", cvv: "" });
    }, 400);
  };

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("success");
      clearCart();
    }, 2200);
  };

  const formatCard = (val: string) =>
    val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const formatExpiry = (val: string) => {
    const v = val.replace(/\D/g, "").slice(0, 4);
    return v.length > 2 ? `${v.slice(0, 2)}/${v.slice(2)}` : v;
  };

  return (
    <AnimatePresence>
      {isPaymentOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-sm"
            onClick={step !== "success" ? handleClose : undefined}
          />
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[130] flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <div className="bg-background w-full sm:max-w-lg max-h-[95vh] overflow-y-auto shadow-2xl">

              {step === "success" ? (
                <div className="flex flex-col items-center justify-center py-16 sm:py-20 px-6 sm:px-8 text-center gap-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                  >
                    <CheckCircle className="w-16 h-16 text-green-600" />
                  </motion.div>
                  <div>
                    <h2 className="text-2xl font-serif italic mb-3">Order Confirmed!</h2>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Dhanyawad for shopping with SÈVE. Your order will be delivered within 5–7 business days across India.
                    </p>
                    <p className="text-[11px] sm:text-xs text-muted-foreground mt-2">Order confirmation sent to your email.</p>
                  </div>
                  <button
                    onClick={() => { handleClose(); }}
                    className="bg-foreground text-background px-10 py-3 text-[11px] sm:text-xs uppercase tracking-[0.2em] hover:bg-foreground/80 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center px-5 sm:px-6 py-4 sm:py-5 border-b border-border">
                    <div>
                      <h2 className="text-sm uppercase tracking-[0.2em] font-medium">Secure Checkout</h2>
                      <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5">All payments are encrypted & secure</p>
                    </div>
                    <button onClick={handleClose} className="hover:opacity-60 transition-opacity">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="px-5 sm:px-6 py-3 sm:py-4 bg-muted/40 border-b border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{cart.reduce((s, i) => s + i.quantity, 0)} item(s)</span>
                      <span className="font-medium">₹{cartTotal.toLocaleString("en-IN")}</span>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 py-5 sm:py-6 space-y-3">
                    <p className="text-[11px] sm:text-xs uppercase tracking-widest font-medium text-muted-foreground mb-4">Choose Payment Method</p>

                    {/* UPI */}
                    <div className={`border transition-all ${method === "upi" ? "border-foreground" : "border-border hover:border-foreground/40"}`}>
                      <button
                        className="w-full flex justify-between items-center p-4 text-left"
                        onClick={() => setMethod(method === "upi" ? "" : "upi")}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-50 flex items-center justify-center rounded text-xs font-bold text-blue-600">UPI</div>
                          <div>
                            <p className="text-sm font-medium">UPI</p>
                            <p className="text-xs text-muted-foreground">GPay, PhonePe, Paytm, BHIM</p>
                          </div>
                        </div>
                        {method === "upi" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      {method === "upi" && (
                        <div className="px-4 pb-4 space-y-4">
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {UPI_APPS.map((app) => (
                              <button
                                key={app.name}
                                onClick={() => setUpiApp(app.name)}
                                className={`p-2 border text-center transition-all ${upiApp === app.name ? "border-foreground bg-foreground/5" : "border-border hover:border-foreground/40"}`}
                              >
                                <span className="text-[10px] font-bold" style={{ color: app.color }}>{app.abbr}</span>
                              </button>
                            ))}
                          </div>
                          <div>
                            <p className="text-[11px] sm:text-xs text-muted-foreground mb-2">Or enter UPI ID</p>
                            <input
                              type="text"
                              placeholder="yourname@upi"
                              value={upiId}
                              onChange={(e) => setUpiId(e.target.value)}
                              className="w-full border border-border px-3 py-2.5 text-base sm:text-sm focus:outline-none focus:border-foreground bg-transparent"
                            />
                          </div>
                          <button
                            onClick={handlePay}
                            disabled={loading || (!upiApp && !upiId)}
                            className="w-full bg-foreground text-background py-3.5 text-[11px] sm:text-xs uppercase tracking-[0.2em] hover:bg-foreground/80 transition-colors disabled:opacity-40"
                          >
                            {loading ? "Processing..." : `Pay ₹${cartTotal.toLocaleString("en-IN")}`}
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Card */}
                    <div className={`border transition-all ${method === "card" ? "border-foreground" : "border-border hover:border-foreground/40"}`}>
                      <button
                        className="w-full flex justify-between items-center p-4 text-left"
                        onClick={() => setMethod(method === "card" ? "" : "card")}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gray-50 flex items-center justify-center rounded">
                            <span className="text-[9px] font-bold text-gray-600">CARD</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium">Credit / Debit Card</p>
                            <p className="text-xs text-muted-foreground">Visa, Mastercard, RuPay, Amex</p>
                          </div>
                        </div>
                        {method === "card" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      {method === "card" && (
                        <div className="px-4 pb-4 space-y-3">
                          <input
                            type="text"
                            placeholder="Card Number"
                            value={card.number}
                            onChange={(e) => setCard({ ...card, number: formatCard(e.target.value) })}
                            className="w-full border border-border px-3 py-2.5 text-base sm:text-sm focus:outline-none focus:border-foreground bg-transparent"
                          />
                          <input
                            type="text"
                            placeholder="Cardholder Name"
                            value={card.name}
                            onChange={(e) => setCard({ ...card, name: e.target.value })}
                            className="w-full border border-border px-3 py-2.5 text-base sm:text-sm focus:outline-none focus:border-foreground bg-transparent"
                          />
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                              type="text"
                              placeholder="MM/YY"
                              value={card.expiry}
                              onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })}
                              className="border border-border px-3 py-2.5 text-base sm:text-sm focus:outline-none focus:border-foreground bg-transparent"
                            />
                            <input
                              type="password"
                              placeholder="CVV"
                              maxLength={3}
                              value={card.cvv}
                              onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 3) })}
                              className="border border-border px-3 py-2.5 text-base sm:text-sm focus:outline-none focus:border-foreground bg-transparent"
                            />
                          </div>
                          <button
                            onClick={handlePay}
                            disabled={loading || !card.number || !card.name || !card.expiry || !card.cvv}
                            className="w-full bg-foreground text-background py-3.5 text-[11px] sm:text-xs uppercase tracking-[0.2em] hover:bg-foreground/80 transition-colors disabled:opacity-40"
                          >
                            {loading ? "Processing..." : `Pay ₹${cartTotal.toLocaleString("en-IN")}`}
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Net Banking */}
                    <div className={`border transition-all ${method === "netbanking" ? "border-foreground" : "border-border hover:border-foreground/40"}`}>
                      <button
                        className="w-full flex justify-between items-center p-4 text-left"
                        onClick={() => setMethod(method === "netbanking" ? "" : "netbanking")}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-green-50 flex items-center justify-center rounded">
                            <span className="text-[9px] font-bold text-green-700">NET</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium">Net Banking</p>
                            <p className="text-xs text-muted-foreground">All major Indian banks</p>
                          </div>
                        </div>
                        {method === "netbanking" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      {method === "netbanking" && (
                        <div className="px-4 pb-4 space-y-3">
                          <select
                            value={selectedBank}
                            onChange={(e) => setSelectedBank(e.target.value)}
                            className="w-full border border-border px-3 py-2.5 text-base sm:text-sm focus:outline-none focus:border-foreground bg-background"
                          >
                            <option value="">Select your bank</option>
                            {BANKS.map((b) => <option key={b} value={b}>{b}</option>)}
                          </select>
                          <button
                            onClick={handlePay}
                            disabled={loading || !selectedBank}
                            className="w-full bg-foreground text-background py-3.5 text-[11px] sm:text-xs uppercase tracking-[0.2em] hover:bg-foreground/80 transition-colors disabled:opacity-40"
                          >
                            {loading ? "Redirecting to bank..." : `Pay ₹${cartTotal.toLocaleString("en-IN")}`}
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Cash on Delivery */}
                    <div className={`border transition-all ${method === "cod" ? "border-foreground" : "border-border hover:border-foreground/40"}`}>
                      <button
                        className="w-full flex justify-between items-center p-4 text-left"
                        onClick={() => setMethod(method === "cod" ? "" : "cod")}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-orange-50 flex items-center justify-center rounded">
                            <span className="text-[9px] font-bold text-orange-700">COD</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium">Cash on Delivery</p>
                            <p className="text-xs text-muted-foreground">Pay when you receive · Pan India</p>
                          </div>
                        </div>
                        {method === "cod" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      {method === "cod" && (
                        <div className="px-4 pb-4 space-y-3">
                          <p className="text-[11px] sm:text-xs text-muted-foreground bg-muted/50 p-3">
                            Cash on Delivery is available for orders up to ₹50,000 across India. An additional handling fee of ₹49 may apply.
                          </p>
                          <button
                            onClick={handlePay}
                            disabled={loading}
                            className="w-full bg-foreground text-background py-3.5 text-[11px] sm:text-xs uppercase tracking-[0.2em] hover:bg-foreground/80 transition-colors disabled:opacity-40"
                          >
                            {loading ? "Placing Order..." : "Confirm Order (COD)"}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-6 text-center">
                    <p className="text-xs sm:text-[10px] text-muted-foreground">
                      🔒 256-bit SSL encrypted · RBI compliant · All transactions are secure
                    </p>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
