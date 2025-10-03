import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import { Heart, Users, Globe, TrendingUp, Quote } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const impactStats = [
    { icon: Heart, label: "Meals Donated", value: "50,000+", color: "text-primary" },
    { icon: Users, label: "Active Volunteers", value: "1,000+", color: "text-secondary" },
    { icon: Globe, label: "Communities Served", value: "25+", color: "text-spiritual-gold" },
    { icon: TrendingUp, label: "Monthly Growth", value: "15%", color: "text-accent" },
  ];

  const testimonials = [
    {
      quote: "The joy on a child's face when receiving a warm meal is priceless. Annadanaam has given me purpose.",
      author: "Priya Sharma",
      role: "Volunteer since 2022"
    },
    {
      quote: "Through food donation, I've learned that giving is not about abundance, but about sharing what we have with love.",
      author: "Raj Patel",
      role: "Monthly Donor"
    },
    {
      quote: "Every grain of rice donated with devotion becomes a prayer for humanity's well-being.",
      author: "Meera Krishnan",
      role: "Community Leader"
    }
  ];

  return (
    <div className="min-h-screen">
      <Hero />

      

      {/* Mission Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our Sacred <span className="text-primary">Mission</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Rooted in the ancient wisdom of Annadanaam - the sacred act of food donation - 
              we believe that nourishment is a fundamental right. Our mission transcends feeding 
              the hungry; we aim to build bridges of compassion and unity through every meal shared.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="spiritual-card text-center"
            >
              <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Compassionate Giving</h3>
              <p className="text-muted-foreground">
                Every meal is prepared and served with love, recognizing the divine in every soul we serve.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="spiritual-card text-center"
            >
              <Users className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Community Unity</h3>
              <p className="text-muted-foreground">
                Building bridges across communities, bringing people together through the universal language of food.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="spiritual-card text-center"
            >
              <Globe className="h-12 w-12 text-spiritual-gold mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Sustainable Impact</h3>
              <p className="text-muted-foreground">
                Creating lasting change through education, empowerment, and sustainable food systems.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our <span className="text-primary">Impact</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Together, we're creating waves of positive change across communities
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <stat.icon className={`h-12 w-12 ${stat.color} mx-auto mb-4`} />
                <div className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Voices of <span className="text-primary">Gratitude</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Hear from our community members whose lives have been touched by the spirit of giving
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="spiritual-card"
              >
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.author}</div>
                  <div className="text-sm text-primary">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Join the Sacred Act of <span className="text-spiritual-gold">Annadanaam</span>
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Every contribution, whether time, resources, or love, creates ripples of positive change. 
              Be part of something greater than yourself.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/donate" 
                className="bg-white text-primary px-8 py-4 rounded-full font-medium hover:bg-white/90 transition-all duration-300 hover:scale-105"
              >
                Start Donating Today
              </Link>
              <Link 
                to="/volunteer" 
                className="border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-all duration-300"
              >
                Become a Volunteer
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;