import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-background.jpg";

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
            శ్రీ సీతారామ అన్న సత్రం
            <br />
            <span className="text-spiritual-gold">అన్నదాన సేవ</span>
            <br />
            ప్రేమతో
          </motion.h1>

          <motion.p
            className="hero-subtitle text-white/90 mb-8 mx-auto text-sm md:text-base leading-relaxed max-w-4xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            అన్నదానం యొక్క పవిత్రమైన సంప్రదాయంలో - ఆహారం యొక్క బహుమతి - ప్రతి భోజనం పంచుకోవడం ప్రేమ, కరుణ మరియు ఐక్యత యొక్క చర్య అని మేము నమ్ముతాము. మా సంఘాలలో శరీరాలు మరియు ఆత్మలను పోషించడంలో మాతో చేరండి.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link 
              to="/about" 
              className="btn-spiritual inline-flex items-center space-x-2"
            >
              <span>About</span>
              <ArrowRight className="h-5 w-5" />
            </Link>

            <Link 
              to="/events" 
              className="btn-earth text-white border-white/30 hover:bg-white/10 inline-flex items-center space-x-2"
            >
              <span>Events</span>
              <Play className="h-5 w-5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;