import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-annadanaam.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-16 flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={heroImage}
          alt="Food donation - sharing meals with love"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1 
            className="hero-title text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Sree Seetha Rama Anna Sathram
            <br />
            <span className="text-spiritual-gold">Annadana Seva</span>
            <br />
            with Love
          </motion.h1>

          <motion.p
            className="hero-subtitle text-white/90 mb-8 mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            In the sacred tradition of Annadanaam - the gift of food - we believe 
            that every meal shared is an act of love, compassion, and unity. Join us in 
            nourishing bodies and souls across our communities.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link 
              to="/donate" 
              className="btn-spiritual inline-flex items-center space-x-2"
            >
              <span>Donate Now</span>
              <ArrowRight className="h-5 w-5" />
            </Link>

            <Link 
              to="/volunteer" 
              className="btn-earth text-white border-white/30 hover:bg-white/10 inline-flex items-center space-x-2"
            >
              <span>Volunteer With Us</span>
              <Play className="h-5 w-5" />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-spiritual-gold mb-2">50K+</div>
              <div className="text-white/80 text-sm">Meals Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-spiritual-gold mb-2">1000+</div>
              <div className="text-white/80 text-sm">Volunteers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-spiritual-gold mb-2">25+</div>
              <div className="text-white/80 text-sm">Communities</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;