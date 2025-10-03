import { motion } from "framer-motion";
import { Heart, BookOpen, Users, Leaf } from "lucide-react";

const About = () => {
  const values = [
    { icon: Heart, title: "Compassion", text: "Seeing the divine in every being we serve." },
    { icon: BookOpen, title: "Wisdom", text: "Guided by the spirit of Annadanaam and seva." },
    { icon: Users, title: "Community", text: "Serving together builds bonds that last." },
    { icon: Leaf, title: "Sustainability", text: "Reducing waste and sourcing responsibly." },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="bg-gradient-primary py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Heart className="h-16 w-16 text-spiritual-gold mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">About Sree Seetha Rama Anna Sathram</h1>
            <p className="text-white/90 text-lg max-w-3xl mx-auto">
              We are a volunteer-driven movement dedicated to nourishing bodies and uplifting spirits through food.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="spiritual-card">
              <h3 className="text-2xl font-bold text-foreground mb-3">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To share wholesome meals with love, foster community, and inspire a culture of giving rooted in dignity and respect.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="spiritual-card">
              <h3 className="text-2xl font-bold text-foreground mb-3">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                A world where no one sleeps hungry and every act of service becomes a source of inner joy.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Our Values</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="spiritual-card text-center"
              >
                <v.icon className="h-10 w-10 text-primary mx-auto mb-3" />
                <div className="text-xl font-semibold text-foreground">{v.title}</div>
                <p className="text-muted-foreground mt-2">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;



