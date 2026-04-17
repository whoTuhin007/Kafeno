import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import { Skeleton } from "@/components/ui/skeleton";
import { CalendarDays, ShoppingBag } from "lucide-react";

interface Booking {
  id: string;
  booking_date: string;
  booking_time: string;
  party_size: number;
  status: string;
  special_requests: string | null;
  customer_name: string;
  created_at: string;
}

interface Order {
  id: string;
  pickup_time: string;
  pickup_date: string;
  total_amount: number;
  status: string;
  created_at: string;
  order_items: { item_name: string; quantity: number; unit_price: number }[];
}

const statusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
  switch (status) {
    case "approved":
    case "paid":
    case "ready":
    case "picked_up":
      return "default";
    case "rejected":
    case "cancelled":
      return "destructive";
    case "pending":
    case "preparing":
      return "secondary";
    default:
      return "outline";
  }
};

const Account = () => {
  const { user, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      const [bRes, oRes] = await Promise.all([
        supabase.from("bookings").select("*").order("booking_date", { ascending: false }).limit(50),
        supabase.from("orders").select("*, order_items(item_name, quantity, unit_price)").order("created_at", { ascending: false }).limit(50),
      ]);
      setBookings((bRes.data ?? []) as Booking[]);
      setOrders((oRes.data ?? []) as Order[]);
      setLoading(false);
    };
    load();
  }, [user]);

  const cancelBooking = async (id: string) => {
    const { error } = await supabase.from("bookings").update({ status: "cancelled" }).eq("id", id);
    if (!error) {
      setBookings((b) => b.map((x) => x.id === id ? { ...x, status: "cancelled" } : x));
    }
  };

  return (
    <SiteLayout>
      <section className="section-padding">
        <div className="container-cafe max-w-4xl">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-eyebrow mb-2">My account</p>
              <h1 className="text-display text-4xl sm:text-5xl">Hello{user?.email ? `, ${user.email.split("@")[0]}` : ""}.</h1>
            </div>
            <Button variant="ghost" size="sm" onClick={signOut}>Sign out</Button>
          </div>

          <Tabs defaultValue="bookings">
            <TabsList className="bg-cream mb-6">
              <TabsTrigger value="bookings" className="gap-2"><CalendarDays className="h-4 w-4" /> Bookings</TabsTrigger>
              <TabsTrigger value="orders" className="gap-2"><ShoppingBag className="h-4 w-4" /> Orders</TabsTrigger>
            </TabsList>

            <TabsContent value="bookings">
              {loading ? <Skeleton className="h-40 rounded-2xl" /> : bookings.length === 0 ? (
                <EmptyState message="No bookings yet" cta="Book a table" to="/book" />
              ) : (
                <div className="space-y-3">
                  {bookings.map((b) => (
                    <div key={b.id} className="bg-card border border-border/60 rounded-2xl p-5 shadow-soft flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-serif text-lg">{format(new Date(b.booking_date), "EEE, MMM d")} · {b.booking_time.slice(0,5)}</p>
                          <Badge variant={statusVariant(b.status)} className="capitalize">{b.status}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{b.party_size} {b.party_size === 1 ? "guest" : "guests"} · {b.customer_name}</p>
                        {b.special_requests && <p className="text-xs text-muted-foreground mt-1 italic">"{b.special_requests}"</p>}
                      </div>
                      {(b.status === "pending" || b.status === "approved") && (
                        <Button variant="outline" size="sm" onClick={() => cancelBooking(b.id)}>Cancel</Button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="orders">
              {loading ? <Skeleton className="h-40 rounded-2xl" /> : orders.length === 0 ? (
                <EmptyState message="No orders yet" cta="Order takeaway" to="/menu" />
              ) : (
                <div className="space-y-3">
                  {orders.map((o) => (
                    <div key={o.id} className="bg-card border border-border/60 rounded-2xl p-5 shadow-soft">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <p className="font-serif text-lg">Pickup at {o.pickup_time.slice(0,5)}</p>
                          <p className="text-xs text-muted-foreground">{format(new Date(o.created_at), "MMM d, yyyy · HH:mm")}</p>
                        </div>
                        <div className="text-right">
                          <Badge variant={statusVariant(o.status)} className="capitalize mb-1">{o.status.replace("_", " ")}</Badge>
                          <p className="text-sm font-medium tabular-nums">${Number(o.total_amount).toFixed(2)}</p>
                        </div>
                      </div>
                      <ul className="text-sm text-muted-foreground space-y-1 border-t border-border/40 pt-3">
                        {o.order_items?.map((it, i) => (
                          <li key={i} className="flex justify-between">
                            <span>{it.quantity}× {it.item_name}</span>
                            <span className="tabular-nums">${(it.quantity * Number(it.unit_price)).toFixed(2)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </SiteLayout>
  );
};

function EmptyState({ message, cta, to }: { message: string; cta: string; to: string }) {
  return (
    <div className="bg-card border border-border/60 rounded-2xl p-10 text-center shadow-soft">
      <p className="text-muted-foreground mb-4">{message}</p>
      <Button variant="sage" asChild><a href={to}>{cta}</a></Button>
    </div>
  );
}

export default Account;
