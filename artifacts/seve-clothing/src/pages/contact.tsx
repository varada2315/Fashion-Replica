import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="w-full min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 sm:pt-32 pb-6 px-4 sm:px-6 md:px-12 max-w-[1200px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground mb-3">Get in Touch</p>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-serif italic">Contact Us</h1>
        </motion.div>
      </div>

      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24">
          
          {/* Contact Info */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-10">
            <div>
              <h2 className="font-serif italic text-2xl mb-6">Mumbai Flagship</h2>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium mb-1">SÈVE India — Flagship Atelier</p>
                    <p className="text-sm text-muted-foreground">401, Bandra Kurla Complex,<br />Bandra East, Mumbai — 400 051<br />Maharashtra, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium mb-1">Phone</p>
                    <p className="text-sm text-muted-foreground">+91 22 4567 8901</p>
                    <p className="text-sm text-muted-foreground">+91 98765 43210 (WhatsApp)</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium mb-1">Email</p>
                    <p className="text-sm text-muted-foreground">hello@seveindia.com</p>
                    <p className="text-sm text-muted-foreground">press@seveindia.com</p>
                    <p className="text-sm text-muted-foreground">wholesale@seveindia.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium mb-1">Studio Hours</p>
                    <p className="text-sm text-muted-foreground">Mon – Sat: 10:00 AM – 7:00 PM IST</p>
                    <p className="text-sm text-muted-foreground">Sunday: By appointment only</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-10">
              <h3 className="font-serif italic text-xl mb-6">Other Locations</h3>
              <div className="space-y-6">
                {[
                  { city: "New Delhi", address: "Khan Market, New Delhi — 110 003", phone: "+91 11 4567 8901" },
                  { city: "Bangalore", address: "UB City Mall, Vittal Mallya Road, Bengaluru — 560 001", phone: "+91 80 4567 8901" },
                  { city: "Jaipur", address: "MI Road, Pink City, Jaipur — 302 001", phone: "+91 141 456 7890" },
                ].map((loc) => (
                  <div key={loc.city}>
                    <p className="text-sm font-medium">{loc.city}</p>
                    <p className="text-xs text-muted-foreground mt-1">{loc.address}</p>
                    <p className="text-xs text-muted-foreground">{loc.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="font-serif italic text-2xl mb-6 sm:mb-8">Send a Message</h2>
            {sent && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 text-sm mb-6">
                Dhanyawad! Your message has been received. We'll respond within 48 hours.
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground block mb-2">Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-foreground transition-colors text-base sm:text-sm"
                  />
                </div>
                <div>
                  <label className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground block mb-2">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-foreground transition-colors text-base sm:text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground block mb-2">Subject</label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  required
                  className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-foreground transition-colors text-base sm:text-sm text-foreground"
                >
                  <option value="">Select a topic</option>
                  <option>Order Enquiry</option>
                  <option>Custom / Bespoke Order</option>
                  <option>Wholesale / Stockist</option>
                  <option>Press & Media</option>
                  <option>Artisan Partnership</option>
                  <option>General Enquiry</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground block mb-2">Message</label>
                <textarea
                  rows={5}
                  required
                  placeholder="Tell us how we can help..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-foreground transition-colors text-base sm:text-sm resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto bg-foreground text-background px-10 py-4 text-[11px] sm:text-xs uppercase tracking-[0.2em] hover:bg-foreground/80 transition-colors"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
