import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { CalendarIcon, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const TIMES = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
];

const bookingSchema = z.object({
  customer_name: z.string().trim().min(2).max(100),
  customer_phone: z.string().trim().min(6).max(30),
  party_size: z.number().int().min(1).max(20),
  booking_date: z.date(),
  booking_time: z.string(),
  special_requests: z.string().max(500).optional(),
});

const Book = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState<string>("");
  const [partySize, setPartySize] = useState<string>("2");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [profile, setProfile] = useState<{ full_name?: string | null; phone?: string | null }>({});

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      supabase.from("profiles").select("full_name, phone").eq("user_id", user.id).maybeSingle()
        .then(({ data }) => data && setProfile(data));
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    const formData = new FormData(e.currentTarget);
    const payload = {
      customer_name: formData.get("customer_name") as string,
      customer_phone: formData.get("customer_phone") as string,
      party_size: parseInt(partySize),
      booking_date: date!,
      booking_time: time,
      special_requests: (formData.get("special_requests") as string) || undefined,
    };
    if (!date || !time) {
      toast.error("Please pick a date and time.");
      return;
    }
    const parsed = bookingSchema.safeParse(payload);
    if (!parsed.success) {
      toast.error(parsed.error.errors[0].message);
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from("bookings").insert({
      user_id: user.id,
      customer_name: parsed.data.customer_name,
      customer_phone: parsed.data.customer_phone,
      party_size: parsed.data.party_size,
      booking_date: format(parsed.data.booking_date, "yyyy-MM-dd"),
      booking_time: parsed.data.booking_time,
      special_requests: parsed.data.special_requests ?? null,
    });
    setSubmitting(false);
    if (error) {
      toast.error(error.message);
    } else {
      setSuccess(true);
    }
  };

  if (success) {
    return (
      <SiteLayout>
        <section className="section-padding">
          <div className="container-cafe max-w-md text-center">
            <div className="inline-flex h-16 w-16 rounded-full bg-primary-soft items-center justify-center mb-6 animate-scale-in">
              <Check className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-display text-4xl mb-4">Reservation requested</h1>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Thank you. Our team will review and confirm your booking shortly. You can track its status in your account.
            </p>
            <div className="flex gap-3 justify-center">
              <Button variant="sage" asChild><a href="/account">View my bookings</a></Button>
              <Button variant="outline" asChild><a href="/">Back to home</a></Button>
            </div>
          </div>
        </section>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="section-padding">
        <div className="container-cafe max-w-2xl">
          <div className="text-center mb-10">
            <p className="text-eyebrow mb-3">Reservations</p>
            <h1 className="text-display text-4xl sm:text-5xl mb-4">Book a table</h1>
            <p className="text-muted-foreground">We'll confirm your booking within an hour.</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-card border border-border/60 rounded-3xl p-6 sm:p-10 shadow-soft space-y-6">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <Label htmlFor="customer_name">Name</Label>
                <Input id="customer_name" name="customer_name" defaultValue={profile.full_name ?? ""} required className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="customer_phone">Phone</Label>
                <Input id="customer_phone" name="customer_phone" type="tel" defaultValue={profile.phone ?? ""} required className="mt-1.5" />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-5">
              <div className="sm:col-span-2">
                <Label>Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn("w-full mt-1.5 justify-start text-left font-normal h-10", !date && "text-muted-foreground")}
                    >
                      <CalendarIcon className="h-4 w-4" />
                      {date ? format(date, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-popover" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                      initialFocus
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div>
                <Label>Party size</Label>
                <Select value={partySize} onValueChange={setPartySize}>
                  <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-popover">
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                      <SelectItem key={n} value={String(n)}>{n} {n === 1 ? "person" : "people"}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Time</Label>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-2">
                {TIMES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTime(t)}
                    className={cn(
                      "py-2 rounded-full text-sm border transition-base",
                      time === t
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background border-border hover:border-primary/50",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="special_requests">Special requests (optional)</Label>
              <Textarea id="special_requests" name="special_requests" rows={3} maxLength={500} className="mt-1.5"
                placeholder="Allergies, occasion, seating preference…" />
            </div>

            <Button type="submit" variant="sage" size="lg" className="w-full" disabled={submitting}>
              {submitting ? "Sending…" : "Request reservation"}
            </Button>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Book;
