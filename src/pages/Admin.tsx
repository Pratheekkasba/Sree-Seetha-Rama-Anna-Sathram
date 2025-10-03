import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, BookOpen, CalendarDays, Image as ImageIcon, Save, Link as LinkIcon, Trash2, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Story = { title: string; text: string };

const Admin = () => {
  const { toast } = useToast();
  const STORAGE_KEY = "annadanaam-admin-data-v1";
  const [stats, setStats] = useState({ meals: 50000, volunteers: 1000, communities: 25 });
  const [stories, setStories] = useState<Story[]>([{ title: "A shared meal", text: "Smiles at the community kitchen." }]);
  const [events, setEvents] = useState([{ title: "Community Drive", date: "2025-10-15", location: "Hyderabad" }]);
  const [gallery, setGallery] = useState<string[]>([
    "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1200&auto=format&fit=crop",
  ]);
  const isMounted = useRef(false);
  const saveTimer = useRef<number | null>(null);

  const data = useMemo(() => ({ stats, stories, events, gallery }), [stats, stories, events, gallery]);

  // Load initial state from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.stats) setStats(parsed.stats);
        if (parsed?.stories) setStories(parsed.stories);
        if (parsed?.events) setEvents(parsed.events);
        if (parsed?.gallery) setGallery(parsed.gallery);
      }
    } catch {}
    isMounted.current = true;
  }, []);

  // Autosave with debounce
  useEffect(() => {
    if (!isMounted.current) return;
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch {}
    }, 400);
    return () => {
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
    };
  }, [data]);

  // Cross-tab realtime sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      try {
        const parsed = JSON.parse(e.newValue);
        if (parsed?.stats) setStats(parsed.stats);
        if (parsed?.stories) setStories(parsed.stories);
        if (parsed?.events) setEvents(parsed.events);
        if (parsed?.gallery) setGallery(parsed.gallery);
      } catch {}
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const saveAll = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      toast({ title: "Saved", description: "Admin dashboard content saved locally." });
    } catch {
      toast({ title: "Save failed", description: "Unable to save to this browser.", variant: "destructive" as any });
    }
  };

  return (
    <div className="min-h-screen pt-16">
      <section className="py-10 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center gap-3">
            <BarChart3 className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <motion.div className="spiritual-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
              <h3 className="font-semibold mb-3">Impact Stats</h3>
              <div className="grid gap-3">
                <label className="text-sm">Meals</label>
                <input type="number" min={0} className="border rounded-lg px-3 py-2" value={stats.meals} onChange={(e) => setStats({ ...stats, meals: parseInt(e.target.value) || 0 })} />
                <label className="text-sm">Volunteers</label>
                <input type="number" min={0} className="border rounded-lg px-3 py-2" value={stats.volunteers} onChange={(e) => setStats({ ...stats, volunteers: parseInt(e.target.value) || 0 })} />
                <label className="text-sm">Communities</label>
                <input type="number" min={0} className="border rounded-lg px-3 py-2" value={stats.communities} onChange={(e) => setStats({ ...stats, communities: parseInt(e.target.value) || 0 })} />
              </div>
            </motion.div>

            <motion.div className="spiritual-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-2 mb-3"><BookOpen className="h-5 w-5 text-primary" /><h3 className="font-semibold">Stories</h3></div>
              <div className="grid gap-3">
                {stories.map((s, i) => (
                  <div key={i} className="grid gap-2">
                    <input className="border rounded-lg px-3 py-2" value={s.title} onChange={(e) => setStories(stories.map((x, xi) => xi === i ? { ...x, title: e.target.value } : x))} />
                    <textarea className="border rounded-lg px-3 py-2" value={s.text} onChange={(e) => setStories(stories.map((x, xi) => xi === i ? { ...x, text: e.target.value } : x))} />
                    <div>
                      <button aria-label="Remove story" className="btn-earth" onClick={() => setStories(stories.filter((_, xi) => xi !== i))}>Remove</button>
                    </div>
                  </div>
                ))}
                <button className="btn-earth" onClick={() => setStories([...stories, { title: "", text: "" }])}>Add Story</button>
              </div>
            </motion.div>

            <motion.div className="spiritual-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-2 mb-3"><CalendarDays className="h-5 w-5 text-primary" /><h3 className="font-semibold">Events</h3></div>
              <div className="grid gap-3">
                {events.map((ev, i) => (
                  <div key={i} className="grid gap-2">
                    <input className="border rounded-lg px-3 py-2" value={ev.title} onChange={(e) => setEvents(events.map((x, xi) => xi === i ? { ...x, title: e.target.value } : x))} placeholder="Title" />
                    <input
                      placeholder="dd-mm-yyyy"
                      className="border rounded-lg px-3 py-2"
                      value={ev.date}
                      onChange={(e) => {
                        const raw = e.target.value.trim();
                        // Accept dd-mm-yyyy and yyyy-mm-dd (native date)
                        const normalized = raw.includes("-") && raw.split("-").length === 3 && raw.length === 10
                          ? (raw.match(/^\d{2}-\d{2}-\d{4}$/) ? raw.split("-").reverse().join("-") : raw)
                          : raw;
                        setEvents(events.map((x, xi) => xi === i ? { ...x, date: normalized } : x));
                      }}
                    />
                    <input className="border rounded-lg px-3 py-2" value={ev.location} onChange={(e) => setEvents(events.map((x, xi) => xi === i ? { ...x, location: e.target.value } : x))} placeholder="Location" />
                    <div>
                      <button aria-label="Remove event" className="btn-earth" onClick={() => setEvents(events.filter((_, xi) => xi !== i))}>Remove</button>
                    </div>
                  </div>
                ))}
                <button className="btn-earth" onClick={() => setEvents([...events, { title: "", date: "", location: "" }])}>Add Event</button>
              </div>
            </motion.div>
          </div>

          <div className="spiritual-card">
            <div className="flex items-center gap-2 mb-3"><ImageIcon className="h-5 w-5 text-primary" /><h3 className="font-semibold">Gallery</h3></div>
            <div className="flex gap-2 mb-3">
              <div className="flex-1 flex items-center gap-2">
                <LinkIcon className="h-4 w-4 text-muted-foreground" />
                <input id="newImage" placeholder="Paste image URL and press Add" className="w-full border rounded-lg px-3 py-2" />
              </div>
              <button className="btn-earth inline-flex items-center gap-2" onClick={() => {
                const input = document.getElementById("newImage") as HTMLInputElement | null;
                const url = input?.value.trim();
                if (!url) return;
                setGallery([...gallery, url]);
                if (input) input.value = "";
              }}><Plus className="h-4 w-4" /> Add</button>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {gallery.map((src, i) => (
                <div key={i} className="relative group">
                  <img src={src} alt="Gallery" className="aspect-video w-full object-cover rounded-lg" />
                  <button aria-label="Remove image" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity btn-earth inline-flex items-center gap-1 px-2 py-1" onClick={() => setGallery(gallery.filter((_, xi) => xi !== i))}>
                    <Trash2 className="h-3 w-3" /> Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button onClick={saveAll} className="btn-spiritual inline-flex items-center gap-2"><Save className="h-4 w-4" /> Save Changes</button>
        </div>
      </section>
    </div>
  );
};

export default Admin;



