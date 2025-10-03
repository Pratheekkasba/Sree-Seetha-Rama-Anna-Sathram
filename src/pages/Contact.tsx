import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="bg-gradient-primary py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Get in Touch</h1>
            <p className="text-white/90 text-lg max-w-3xl mx-auto">
              Questions, partnerships, or support—write to us. We’d love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Details & Form */}
      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="spiritual-card">
              <h3 className="text-xl font-bold text-foreground mb-4">Contact Details</h3>
              <div className="space-y-3 text-muted-foreground">
                <div className="flex items-center gap-3"><Mail className="h-5 w-5 text-primary" /><span>Owner: Bandaru Ram Prasad</span></div>
                <div className="flex items-center gap-3"><Phone className="h-5 w-5 text-primary" /><span>+91 7893574802</span></div>
                <div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-primary" /><span>Sree Seetha Rama Anna Sathram, Hyderabad, India</span></div>
              </div>
            </div>
            <div className="spiritual-card">
              <h3 className="text-xl font-bold text-foreground mb-3">Office Hours</h3>
              <p className="text-muted-foreground">Mon - Sat: 9:00 AM - 6:00 PM IST</p>
            </div>
          </div>

          <div className="spiritual-card">
            <h3 className="text-2xl font-bold text-foreground mb-4">Send a Message</h3>
            <form className="grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input className="w-full border border-border rounded-lg px-3 py-3" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input type="email" className="w-full border border-border rounded-lg px-3 py-3" placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Subject</label>
                <input className="w-full border border-border rounded-lg px-3 py-3" placeholder="How can we help?" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <textarea rows={5} className="w-full border border-border rounded-lg px-3 py-3" placeholder="Write your message..." />
              </div>
              <button type="button" onClick={() => alert("Thanks for reaching out! We'll respond shortly.")} className="btn-spiritual flex items-center gap-2">
                <Send className="h-4 w-4" /> Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;



