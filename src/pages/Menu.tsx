import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { useCart } from "@/stores/cartStore";
import { toast } from "sonner";
import { Plus, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";

interface MenuItem {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: string;
  image_url: string | null;
}

const CATEGORY_LABELS: Record<string, string> = {
  coffee: "Coffee",
  tea: "Tea",
  pastry: "Pastries",
  breakfast: "Breakfast",
  lunch: "Lunch",
  dessert: "Desserts",
  drinks: "Drinks",
};
const CATEGORY_ORDER = ["coffee", "tea", "pastry", "breakfast", "lunch", "dessert", "drinks"];

const Menu = () => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const cart = useCart();

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase
        .from("menu_items")
        .select("*")
        .eq("is_available", true)
        .order("sort_order");
      if (error) toast.error("Could not load menu");
      else setItems((data ?? []) as MenuItem[]);
      setLoading(false);
    };
    load();
  }, []);

  const grouped = CATEGORY_ORDER.map((cat) => ({
    category: cat,
    label: CATEGORY_LABELS[cat],
    items: items.filter((i) => i.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <SiteLayout>
      <section className="section-padding">
        <div className="container-cafe">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-eyebrow mb-3">Our menu</p>
            <h1 className="text-display text-4xl sm:text-6xl mb-5">Made fresh, served slow.</h1>
            <p className="text-muted-foreground leading-relaxed">
              Browse the kitchen and bar. Tap the <Plus className="inline h-4 w-4" /> to add to your takeaway order.
            </p>
          </div>

          {cart.count() > 0 && (
            <div className="sticky top-20 z-40 mb-10 max-w-md mx-auto">
              <Link to="/order" className="block">
                <div className="bg-foreground text-background rounded-full px-5 py-3 shadow-elegant flex items-center justify-between hover:scale-[1.02] transition-base">
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="h-4 w-4" />
                    <span className="text-sm font-medium">{cart.count()} item{cart.count() > 1 ? "s" : ""} in basket</span>
                  </div>
                  <span className="text-sm font-medium">${cart.total().toFixed(2)} →</span>
                </div>
              </Link>
            </div>
          )}

          {loading ? (
            <div className="grid sm:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-32 rounded-2xl" />)}
            </div>
          ) : (
            <div className="space-y-16">
              {grouped.map((group) => (
                <div key={group.category}>
                  <h2 className="text-display text-3xl mb-8 pb-3 border-b border-border/60">{group.label}</h2>
                  <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6">
                    {group.items.map((item) => (
                      <div key={item.id} className="flex items-start justify-between gap-4 py-3 group">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline justify-between gap-3 mb-1">
                            <h3 className="font-serif text-lg truncate">{item.name}</h3>
                            <span className="text-sm font-medium text-foreground tabular-nums">${item.price.toFixed(2)}</span>
                          </div>
                          {item.description && (
                            <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                          )}
                        </div>
                        <button
                          onClick={() => {
                            cart.add({ id: item.id, name: item.name, price: Number(item.price), image_url: item.image_url });
                            toast.success(`Added ${item.name}`);
                          }}
                          className="shrink-0 h-9 w-9 rounded-full bg-cream hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-base"
                          aria-label={`Add ${item.name}`}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
};

export default Menu;
