import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background pt-16 sm:pt-24 pb-10 sm:pb-12 border-t border-border">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 sm:gap-12 md:gap-8 mb-12 sm:mb-16">
          <div className="md:col-span-1">
            <h2 className="text-2xl sm:text-3xl font-serif tracking-[0.1em] uppercase mb-6">SÈVE</h2>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Luxury Indian fashion crafted with intentional design, superior handloom textiles, and direct artisan partnerships across India.
            </p>
            <p className="text-xs text-muted-foreground mt-4">Mumbai · Delhi · Bangalore · Jaipur</p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest font-semibold mb-6">Explore</h3>
            <ul className="space-y-4">
              {[
                { label: "Collections", href: "/collection" },
                { label: "New Arrivals", href: "/collection" },
                { label: "Sarees", href: "/collection" },
                { label: "Bridal Edit", href: "/collection" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest font-semibold mb-6">About</h3>
            <ul className="space-y-4">
              {[
                { label: "Our Story", href: "/about" },
                { label: "Artisan Partners", href: "/about" },
                { label: "Press", href: "/press" },
                { label: "Sustainability", href: "/about" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest font-semibold mb-6">Assistance</h3>
            <ul className="space-y-4">
              {[
                { label: "Contact Us", href: "/contact" },
                { label: "Shipping & Returns", href: "/contact" },
                { label: "Size Guide", href: "/contact" },
                { label: "WhatsApp: +91 98765 43210", href: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50 gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} SÈVE India. All rights reserved. · GST: 27AABCS1234R1Z5
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Instagram</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Pinterest</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">The Journal</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
