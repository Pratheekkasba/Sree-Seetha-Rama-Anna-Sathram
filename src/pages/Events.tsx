import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, Send } from "lucide-react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";

type EventItem = { title: string; date: string; location: string; lat?: number; lng?: number };

const defaultEvents: EventItem[] = [
  { title: "Monthly Food Drive", date: "2025-10-20", location: "Hyderabad", lat: 17.385, lng: 78.4867 },
  { title: "School Lunch Program", date: "2025-11-05", location: "Secunderabad", lat: 17.4399, lng: 78.4983 },
];

const Events = () => {
  const STORAGE_KEY = "annadanaam-admin-data-v1";
  const [events, setEvents] = useState<EventItem[]>(defaultEvents);
  const center = useMemo(() => ({ lat: 17.4, lng: 78.49 }), []);

  // Load from localStorage and listen for cross-tab updates
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed?.events) && parsed.events.length) setEvents(parsed.events);
      }
    } catch {}
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      try {
        const parsed = JSON.parse(e.newValue);
        if (Array.isArray(parsed?.events)) setEvents(parsed.events);
      } catch {}
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Persist helper (kept for any future programmatic updates)
  const persist = (next: EventItem[]) => {
    setEvents(next);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const base = raw ? JSON.parse(raw) : {};
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...base, events: next }));
    } catch {}
  };

  const submitRSVP = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Thanks for RSVPing! We'll share details soon.");
  };

  return (
    <div className="min-h-screen pt-16">
      <section className="bg-gradient-primary py-16 text-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <CalendarDays className="h-14 w-14 text-spiritual-gold mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-white">Upcoming Drives & Events</h1>
          <p className="text-white/90 mt-3">Join our community efforts. Every hand helps.</p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10">
          <div className="space-y-6">
            {events.map((ev, i) => (
              <motion.div key={i} className="spiritual-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-foreground">{ev.title}</h3>
                  <span className="text-sm text-muted-foreground">{new Date(ev.date).toDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground mt-2"><MapPin className="h-4 w-4 text-primary" /> {ev.location}</div>
              </motion.div>
            ))}
          </div>

          <div className="spiritual-card">
            <h3 className="text-2xl font-bold text-foreground mb-4">RSVP</h3>
            <form className="grid gap-4" onSubmit={submitRSVP}>
              <div className="grid md:grid-cols-2 gap-4">
                <input className="border rounded-lg px-3 py-3" placeholder="Your name" required />
                <input type="email" className="border rounded-lg px-3 py-3" placeholder="you@example.com" required />
              </div>
              <select className="border rounded-lg px-3 py-3">
                {events.map((ev, i) => (
                  <option key={i}>{ev.title} - {new Date(ev.date).toDateString()}</option>
                ))}
              </select>
              <button type="submit" className="btn-spiritual inline-flex items-center gap-2"><Send className="h-4 w-4" /> RSVP</button>
            </form>
          </div>
        </div>
      </section>

      <section className="pb-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="spiritual-card">
            <h3 className="text-2xl font-bold text-foreground mb-4">Event Locations</h3>
            <div className="h-[420px] w-full rounded-lg overflow-hidden">
              <MapContainer center={[center.lat, center.lng]} zoom={11} style={{ height: "100%", width: "100%" }}>
                <TileLayer
                  attribution='&copy; OpenStreetMap contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {events.map((ev, i) => (
                  <CircleMarker key={i} center={[ev.lat || center.lat, ev.lng || center.lng]} radius={10} color="#ff7a00">
                    <Popup>
                      <div className="space-y-1">
                        <div className="font-semibold">{ev.title}</div>
                        <div className="text-sm">{new Date(ev.date).toDateString()}</div>
                        <div className="text-sm">{ev.location}</div>
                      </div>
                    </Popup>
                  </CircleMarker>
                ))}
              </MapContainer>
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default Events;


