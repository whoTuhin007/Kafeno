import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-cream border-t border-border/60">
      <div className="container-cafe py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-9 w-9 rounded-full bg-gradient-sage flex items-center justify-center">
                <span className="font-serif text-primary-foreground text-lg">k</span>
              </div>
              <div>
                <div className="font-serif text-lg">Kafeno</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Café & Bistro</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Where every cup tells a story. Slow coffee, warm food, and a quiet seat at any time of day.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-base mb-4">Visit</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              42 Linden Avenue<br />
              Old Town District<br />
              Open 7am – 9pm daily
            </p>
          </div>

          <div>
            <h4 className="font-serif text-base mb-4">Discover</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/menu" className="text-muted-foreground hover:text-foreground transition-base">Menu</Link></li>
              <li><Link to="/book" className="text-muted-foreground hover:text-foreground transition-base">Reservations</Link></li>
              <li><Link to="/order" className="text-muted-foreground hover:text-foreground transition-base">Order Takeaway</Link></li>
              <li><Link to="/account" className="text-muted-foreground hover:text-foreground transition-base">My Account</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base mb-4">Follow</h4>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="h-10 w-10 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-base">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Facebook" className="h-10 w-10 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-base">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Twitter" className="h-10 w-10 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-base">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col sm:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Kafeno Café & Bistro. All rights reserved.</p>
          <p>Crafted with care.</p>
        </div>
      </div>
    </footer>
  );
}
