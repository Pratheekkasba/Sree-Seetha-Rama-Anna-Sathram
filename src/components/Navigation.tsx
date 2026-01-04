import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Heart, Moon, Sun } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "next-themes";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Donate", path: "/donate" },
    { name: "Volunteer", path: "/volunteer" },
    { name: "About", path: "/about" },
    { name: "Events", path: "/events" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];


  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full top-0 z-[110] transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 gap-2 md:gap-3">
          {/* Logo (left) */}
          <div className="min-w-0 flex-shrink-0">
            <Link to="/" className="flex items-center space-x-1 md:space-x-2" title="Sree Seetha Rama Anna Sathram">
              <Heart className="h-6 w-6 md:h-8 md:w-8 text-primary flex-shrink-0" />
              <span className="text-xs sm:text-sm md:text-base lg:text-lg font-bold bg-gradient-to-r from-foreground to-spiritual-gold bg-clip-text text-transparent whitespace-nowrap">
                Sree Seetha Rama Anna Sathram
              </span>
            </Link>
          </div>

          {/* Desktop Navigation (center) */}
          <div className="hidden md:flex flex-1 justify-center items-center gap-2 lg:gap-3 xl:gap-4 min-w-0 overflow-hidden">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`text-foreground hover:text-primary transition-colors duration-200 font-medium text-xs lg:text-sm xl:text-base leading-tight whitespace-nowrap flex-shrink-0 ${
                  location.pathname === item.path ? "text-primary" : ""
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Actions (right) */}
          <div className="hidden md:flex items-center justify-end gap-2 lg:gap-3 flex-shrink-0">
            <button
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full border border-border hover:border-primary/50 transition-colors"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <Link to="/donate" className="btn-spiritual h-9 md:h-10 px-2 md:px-3 lg:px-4 py-0 text-xs md:text-sm leading-none inline-flex items-center justify-center text-center whitespace-nowrap">
              Donate Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground hover:text-primary"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

          {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={{ height: isOpen ? "auto" : 0 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block text-foreground hover:text-primary transition-colors duration-200 font-medium ${
                  location.pathname === item.path ? "text-primary" : ""
                }`}
              >
                {item.name}
              </Link>
            ))}
            <button
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="block p-3 rounded-lg border border-border hover:border-primary/50 transition-colors"
            >
              {theme === "dark" ? "Switch to Light" : "Switch to Dark"}
            </button>
            <Link to="/donate" className="btn-spiritual inline-block mt-4 w-full py-3 text-base">
              Donate Now
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navigation;