import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/stores/cartStore";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

const TIMES = ["08:00","08:30","09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","15:00","17:00","17:30","18:00","18:30","19:00","19:30","20:00"];

const orderSchema = z.object({
  customer_name: z.string().trim().min(2).max(100),
  customer_phone: z.string().trim().min(6).max(30),
  pickup_time: z.string().min(1, "Pick a time"),
  notes: z.string().max(500).optional(),
});

const Order = () => {
  const cart = useCart();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [pickupTime, setPickupTime] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [profile, setProfile] = useState<{ full_name?: string | null; phone?: string | null }>({});

  useEffect(() => {
    if (user) {
      supabase.from("profiles").select("full_name, phone").eq("user_id", user.id).maybeSingle()
        .then(({ data }) => data && setProfile(data));
    }
  }, [user]);

  const handleCheckout = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please sign in to order.");
      navigate("/auth");
      return;
    }
    if (cart.items.length === 0) return;
    const formData = new FormData(e.currentTarget);
    const payload = {
      customer_name: formData.get("customer_name") as string,
      customer_phone: formData.get("customer_phone") as string,
      pickup_time: pickupTime,
      notes: (formData.get("notes") as string) || undefined,
    };
    const parsed = orderSchema.safeParse(payload);
    if (!parsed.success) {
      toast.error(parsed.error.errors[0].message);
      return;
    }

    setSubmitting(true);
    // Stage 1: create order as 'pending', will wire Stripe checkout in Stage 2
    const { data: order, error } = await supabase.from("orders").insert({
      user_id: user.id,
      customer_name: parsed.data.customer_name,
      customer_phone: parsed.data.customer_phone,
      pickup_time: parsed.data.pickup_time,
      total_amount: cart.total(),
      notes: parsed.data.notes ?? null,
      status: "pending",
    }).select().single();

    if (error || !order) {
      setSubmitting(false);
      toast.error(error?.message ?? "Could not create order");
      return;
    }

    const itemsPayload = cart.items.map((i) => ({
      order_id: order.id,
      menu_item_id: i.id,
      item_name: i.name,
      quantity: i.quantity,
      unit_price: i.price,
    }));
    const { error: itemsErr } = await supabase.from("order_items").insert(itemsPayload);

    setSubmitting(false);
    if (itemsErr) {
      toast.error(itemsErr.message);
      return;
    }
    cart.clear();
    toast.success("Order placed! Payment integration coming in next step.");
    navigate("/account");
  };

  return (
    <SiteLayout>
      <section className="section-padding">
        <div className="container-cafe max-w-3xl">
          <div className="text-center mb-10">
            <p className="text-eyebrow mb-3">Takeaway</p>
            <h1 className="text-display text-4xl sm:text-5xl mb-4">Your basket</h1>
            <p className="text-muted-foreground">Review your items, choose a pickup time, and check out.</p>
          </div>

          {cart.items.length === 0 ? (
            <div className="bg-card border border-border/60 rounded-3xl p-12 text-center shadow-soft">
              <div className="inline-flex h-14 w-14 rounded-full bg-cream items-center justify-center mb-5">
                <ShoppingBag className="h-5 w-5 text-muted-foreground" />
              </div>
              <h2 className="font-serif text-2xl mb-2">Your basket is empty</h2>
              <p className="text-sm text-muted-foreground mb-6">Browse the menu to add something delicious.</p>
              <Button variant="sage" asChild><Link to="/menu">View menu</Link></Button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-5 gap-8">
              {/* Items */}
              <div className="lg:col-span-3 bg-card border border-border/60 rounded-3xl p-6 sm:p-8 shadow-soft space-y-4">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 py-3 border-b border-border/40 last:border-0">
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-base truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">${item.price.toFixed(2)} each</p>
                    </div>
                    <div className="flex items-center gap-1 bg-cream rounded-full p-1">
                      <button onClick={() => cart.setQty(item.id, item.quantity - 1)} className="h-7 w-7 rounded-full hover:bg-background flex items-center justify-center transition-base">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-7 text-center text-sm font-medium tabular-nums">{item.quantity}</span>
                      <button onClick={() => cart.setQty(item.id, item.quantity + 1)} className="h-7 w-7 rounded-full hover:bg-background flex items-center justify-center transition-base">
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="w-16 text-right text-sm font-medium tabular-nums">${(item.price * item.quantity).toFixed(2)}</div>
                    <button onClick={() => cart.remove(item.id)} className="text-muted-foreground hover:text-destructive transition-base">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
                <Link to="/menu" className="text-sm text-muted-foreground hover:text-foreground transition-base inline-block">+ Add more items</Link>
              </div>

              {/* Checkout */}
              <form onSubmit={handleCheckout} className="lg:col-span-2 bg-cream rounded-3xl p-6 sm:p-8 shadow-soft space-y-5 h-fit">
                <h2 className="font-serif text-2xl">Pickup details</h2>

                <div>
                  <Label htmlFor="customer_name">Name</Label>
                  <Input id="customer_name" name="customer_name" defaultValue={profile.full_name ?? ""} required className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="customer_phone">Phone</Label>
                  <Input id="customer_phone" name="customer_phone" type="tel" defaultValue={profile.phone ?? ""} required className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="pickup_time">Pickup time today</Label>
                  <select
                    id="pickup_time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    required
                    className="mt-1.5 w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                  >
                    <option value="">Select a time</option>
                    {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <Label htmlFor="notes">Notes (optional)</Label>
                  <Textarea id="notes" name="notes" rows={2} maxLength={500} className="mt-1.5" />
                </div>

                <div className="flex justify-between font-serif text-xl pt-3 border-t border-border/60">
                  <span>Total</span>
                  <span className="tabular-nums">${cart.total().toFixed(2)}</span>
                </div>
                {!user && (
                  <p className="text-xs text-muted-foreground text-center">
                    You'll be asked to sign in to confirm.
                  </p>
                )}
                <Button type="submit" variant="hero" size="lg" className="w-full" disabled={submitting}>
                  {submitting ? "Placing order…" : "Place order"}
                </Button>
                <p className="text-xs text-muted-foreground text-center">Stripe payment will be enabled in the next update.</p>
              </form>
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
};

export default Order;
