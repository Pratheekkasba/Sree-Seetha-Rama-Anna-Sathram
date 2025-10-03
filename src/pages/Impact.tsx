import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Leaf, Users, Globe, Award } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const Impact = () => {
  const STORAGE_KEY = "annadanaam-admin-data-v1";
  const [meals, setMeals] = useState<number>(50000);
  const [volunteers, setVolunteers] = useState<number>(1000);
  const [communities, setCommunities] = useState<number>(25);
  const [stories, setStories] = useState(
    [
    {
      title: "Warm Meals, Warmer Smiles",
      text:
        "Every plate served carries compassion. From community kitchens to school drives, your support turns hunger into hope.",
    },
    {
      title: "Locally Sourced, Lovingly Cooked",
      text:
        "We partner with local suppliers to ensure fresh ingredients and support local livelihoods while reducing waste.",
    },
    {
      title: "Volunteers Power the Mission",
      text:
        "From cooking to distribution, volunteers embody the spirit of Annadanaam—service with devotion and humility.",
    },
    ],
  );

  // Load dynamic content from Admin localStorage and keep in sync
  useEffect(() => {
    const load = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (parsed?.stats) {
          if (typeof parsed.stats.meals === "number") setMeals(parsed.stats.meals);
          if (typeof parsed.stats.volunteers === "number") setVolunteers(parsed.stats.volunteers);
          if (typeof parsed.stats.communities === "number") setCommunities(parsed.stats.communities);
        }
        if (Array.isArray(parsed?.stories) && parsed.stories.length) {
          const mapped = parsed.stories.map((s: { title?: string; text?: string }) => ({
            title: s.title || "Story",
            text: s.text || "",
          }));
          setStories(mapped);
        }
      } catch {}
    };
    load();
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) load();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const highlights = [
    { icon: Heart, title: "Meals Served", value: `${meals.toLocaleString()}+`, desc: "Nutritious meals shared with dignity" },
    { icon: Users, title: "Volunteers", value: `${volunteers.toLocaleString()}+`, desc: "People who give time and love" },
    { icon: Globe, title: "Communities", value: `${communities}+`, desc: "Areas reached across the region" },
    { icon: Leaf, title: "Sustainability", value: "75%", desc: "Funds spent directly on food" },
  ];

  const impactOverTime = [
    { month: "Jan", meals: 3200 },
    { month: "Feb", meals: 4100 },
    { month: "Mar", meals: 4500 },
    { month: "Apr", meals: 5200 },
    { month: "May", meals: 5700 },
    { month: "Jun", meals: 6100 },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="bg-gradient-primary py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Award className="h-16 w-16 text-spiritual-gold mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Our Collective Impact</h1>
            <p className="text-white/90 text-lg max-w-3xl mx-auto">
              Your generosity fuels a movement. Here is how compassion, community, and consistency are changing lives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="spiritual-card text-center"
              >
                <h.icon className="h-10 w-10 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground">{h.value}</div>
                <div className="mt-1 font-medium text-foreground/90">{h.title}</div>
                <div className="text-sm text-muted-foreground mt-1">{h.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {stories.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="spiritual-card"
              >
                <h3 className="text-xl font-semibold text-foreground mb-3">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="spiritual-card mb-10">
            <h3 className="text-2xl font-bold text-foreground mb-4">Meals Served Over Time</h3>
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={impactOverTime} margin={{ left: 12, right: 12, top: 12, bottom: 12 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
                  <Line type="monotone" dataKey="meals" stroke="#ff7a00" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Be Part of This Story
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Your contribution today becomes tomorrow’s nourishment. Join us in serving with love.
            </p>
            <a href="/donate" className="btn-spiritual">Donate Now</a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Impact;


