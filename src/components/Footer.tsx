import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 space-y-4">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-spiritual-gold" />
              <span className="text-2xl font-bold">Sree Seetha Rama Anna Sathram</span>
            </div>
            <p className="text-accent-foreground/80 leading-relaxed">
              Serving humanity through the sacred act of food donation. 
              Together, we nourish bodies and souls.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 hover:text-spiritual-gold cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 hover:text-spiritual-gold cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 hover:text-spiritual-gold cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block hover:text-spiritual-gold transition-colors">Home</Link>
              <Link to="/about" className="block hover:text-spiritual-gold transition-colors">About Us</Link>
              <Link to="/impact" className="block hover:text-spiritual-gold transition-colors">Our Impact</Link>
              <Link to="/volunteer" className="block hover:text-spiritual-gold transition-colors">Volunteer</Link>
              <Link to="/admin/login" className="block hover:text-spiritual-gold transition-colors">Admin</Link>
            </div>
          </div>

          {/* Donate */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Get Involved</h3>
            <div className="space-y-2">
              <Link to="/donate" className="block hover:text-spiritual-gold transition-colors">Make a Donation</Link>
              <Link to="/volunteer" className="block hover:text-spiritual-gold transition-colors">Become a Volunteer</Link>
              <Link to="/contact" className="block hover:text-spiritual-gold transition-colors">Partner With Us</Link>
              <a href="#" className="block hover:text-spiritual-gold transition-colors">Monthly Giving</a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-spiritual-gold" />
                <span className="text-sm">owner: Bandaru Ram Prasad</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-spiritual-gold" />
                <span className="text-sm">+91 7893574802</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-spiritual-gold" />
                <span className="text-sm">Hyderabad, Telangana, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-accent-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-accent-foreground/60 text-sm">
            © 2024 Annadanaam. All rights reserved. Made with love for humanity.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-accent-foreground/60 hover:text-spiritual-gold text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-accent-foreground/60 hover:text-spiritual-gold text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;