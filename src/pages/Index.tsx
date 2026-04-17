import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteLayout";
import heroImg from "@/assets/hero-cafe.jpg";
import coffeeImg from "@/assets/menu-coffee.jpg";
import brunchImg from "@/assets/menu-brunch.jpg";
import cornerImg from "@/assets/cafe-corner.jpg";
import { ArrowRight, Coffee, UtensilsCrossed, Clock } from "lucide-react";

const Index = () => {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="container-cafe pt-12 pb-20 lg:pt-20 lg:pb-32">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 animate-fade-in">
              <p className="text-eyebrow mb-5">Est. in Kalyani</p>
              <h1 className="text-display text-5xl sm:text-6xl lg:text-7xl text-foreground mb-6">
                Where every cup tells a <em className="text-primary not-italic">story</em>.
              </h1>
              <p className="text-lg text-muted-foreground max-w-md leading-relaxed mb-8">
                Slow coffee, warm pastries, and a quiet corner for whatever the day asks of you.
                Reserve a table or take it to go.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="hero" size="lg" asChild>
                  <Link to="/book">Reserve a table <ArrowRight className="h-4 w-4" /></Link>
                </Button>
                <Button variant="cream" size="lg" asChild>
                  <Link to="/order">Order takeaway</Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-6 relative animate-fade-in-slow">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-elegant">
                <img
                  src= "/hero.webp"
                  alt="Barista pulling espresso in Kafeno Café"
                  className="w-full h-full object-cover"
                  width={1600}
                  height={1200}
                />
              </div>
              <div className="hidden sm:block absolute -bottom-8 -left-8 bg-background rounded-2xl p-5 shadow-elegant max-w-[220px] animate-scale-in">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 rounded-full bg-accent-soft flex items-center justify-center">
                    <Clock className="h-4 w-4 text-accent-foreground" />
                  </div>
                  <p className="font-serif text-sm">Open today</p>
                </div>
                <p className="text-xs text-muted-foreground">7:00 am – 9:00 pm</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORY STRIP */}
      <section className="bg-cream section-padding">
        <div className="container-cafe">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { icon: Coffee, title: "Slow-roasted beans", body: "Single-origin coffee from small farms, roasted weekly in our courtyard." },
              { icon: UtensilsCrossed, title: "Daily kitchen", body: "Sourdough baked at dawn, brunch served until late, seasonal menus that change with the harvest." },
              { icon: Clock, title: "Time to linger", body: "We don't rush tables. Bring a book, a friend, or a thought worth chasing." },
            ].map((f) => (
              <div key={f.title} className="text-center sm:text-left">
                <div className="inline-flex h-12 w-12 rounded-full bg-background items-center justify-center mb-5 shadow-soft">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-serif text-xl mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE MENU PEEK */}
      <section className="section-padding">
        <div className="container-cafe">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <p className="text-eyebrow mb-3">Signature menu</p>
              <h2 className="text-display text-4xl sm:text-5xl">A taste of what's brewing.</h2>
            </div>
            <Button variant="link" asChild className="text-foreground self-start sm:self-end">
              <Link to="/menu">View full menu <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <article className="group rounded-3xl overflow-hidden bg-card shadow-soft hover:shadow-elegant transition-smooth">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={coffeeImg} alt="Latte and croissant" loading="lazy" width={1024} height={1024}
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth" />
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-eyebrow mb-2">Coffee · From $3.50</p>
                <h3 className="font-serif text-2xl mb-2">Slow morning rituals</h3>
                <p className="text-sm text-muted-foreground">Espresso, flat white, matcha latte — pulled with intention.</p>
              </div>
            </article>
            <article className="group rounded-3xl overflow-hidden bg-card shadow-soft hover:shadow-elegant transition-smooth">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={brunchImg} alt="Avocado toast brunch" loading="lazy" width={1024} height={1024}
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth" />
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-eyebrow mb-2">Brunch · From $9.50</p>
                <h3 className="font-serif text-2xl mb-2">All-day kitchen</h3>
                <p className="text-sm text-muted-foreground">Avocado toast, eggs benedict, bowls — fresh and seasonal.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="section-padding bg-gradient-cream">
        <div className="container-cafe">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="rounded-3xl overflow-hidden shadow-elegant order-last lg:order-first">
              <img src={cornerImg} alt="Quiet café corner" loading="lazy" width={1024} height={1280}
                className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-eyebrow mb-4">Reservations</p>
              <h2 className="text-display text-4xl sm:text-5xl mb-5">Save your seat.<br/>Stay as long as you like.</h2>
              <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
                Tables for two, four, or your whole crew — all confirmed by our team within the hour.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="sage" size="lg" asChild>
                  <Link to="/book">Book a table</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/order">Order takeaway</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Index;
