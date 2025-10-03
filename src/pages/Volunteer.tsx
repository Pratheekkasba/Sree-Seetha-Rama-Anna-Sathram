import { motion } from "framer-motion";
import { Users, HandHeart, ClipboardList, Truck, UtensilsCrossed } from "lucide-react";

const Volunteer = () => {
  const roles = [
    { icon: UtensilsCrossed, title: "Cooking Crew", desc: "Prepare wholesome meals in our community kitchens." },
    { icon: Truck, title: "Distribution Team", desc: "Deliver meals to communities with care and dignity." },
    { icon: ClipboardList, title: "Event Support", desc: "Coordinate drives, manage logistics, and welcome guests." },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="bg-gradient-primary py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <HandHeart className="h-16 w-16 text-spiritual-gold mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Serve with Heart</h1>
            <p className="text-white/90 text-lg max-w-3xl mx-auto">
              Volunteers are the heartbeat of Annadanaam. Join a compassionate community and make a tangible impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Roles */}
      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Volunteer Roles</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {roles.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="spiritual-card text-center"
              >
                <r.icon className="h-10 w-10 text-primary mx-auto mb-3" />
                <div className="text-xl font-semibold text-foreground">{r.title}</div>
                <p className="text-muted-foreground mt-2">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sign-up */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="spiritual-card">
            <h3 className="text-2xl font-bold text-foreground mb-4 text-center">Become a Volunteer</h3>
            <form className="grid gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input className="w-full border border-border rounded-lg px-3 py-3" placeholder="Your name" />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input type="email" className="w-full border border-border rounded-lg px-3 py-3" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone</label>
                  <input className="w-full border border-border rounded-lg px-3 py-3" placeholder="99999 99999" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Preferred Role</label>
                <select className="w-full border border-border rounded-lg px-3 py-3">
                  <option>Cooking Crew</option>
                  <option>Distribution Team</option>
                  <option>Event Support</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Availability</label>
                <input className="w-full border border-border rounded-lg px-3 py-3" placeholder="Weekends / Weekdays / Evenings" />
              </div>
              <button type="button" onClick={() => alert("Thank you for volunteering! We'll reach out soon.")} className="btn-spiritual">
                Submit Interest
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Volunteer;



