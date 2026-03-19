import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background pt-24 pb-12 border-t border-border">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-1">
            <h2 className="text-3xl font-serif tracking-[0.1em] uppercase mb-6">SÈVE</h2>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Haute couture and luxury garments crafted with intentional design, superior materials, and ethical practices in our Parisian atelier.
            </p>
          </div>
          
          <div>
            <h3 className="text-xs uppercase tracking-widest font-semibold mb-6">Explore</h3>
            <ul className="space-y-4">
              {['Collections', 'New Arrivals', 'Accessories', 'Atelier'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(' ', '-')}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest font-semibold mb-6">About</h3>
            <ul className="space-y-4">
              {['Our Story', 'Sustainability', 'Press', 'Careers'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(' ', '-')}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest font-semibold mb-6">Assistance</h3>
            <ul className="space-y-4">
              {['Contact Us', 'Shipping & Returns', 'Size Guide', 'FAQ'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(' ', '-')}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50 gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} SÈVE Paris. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Instagram</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Pinterest</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Journal</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
