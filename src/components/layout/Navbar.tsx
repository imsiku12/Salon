"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticEffect } from "@/components/ui/MagneticEffect";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "Membership", href: "#membership" },
  { name: "Gallery", href: "#gallery" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Team", href: "#team" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 z-50">
            <span className={`font-heading text-2xl font-bold tracking-tight transition-colors ${isScrolled ? "text-primary" : "text-white"}`}>
              D3 Salon
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <MagneticEffect key={link.name}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors block py-2 ${
                    isScrolled 
                      ? "text-foreground/80 hover:text-primary" 
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              </MagneticEffect>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <MagneticEffect>
              <Link href="tel:+14699807770">
                <Button variant="ghost" size="icon" className={`rounded-full transition-colors ${isScrolled ? "text-foreground" : "text-white hover:bg-white/20 hover:text-white"}`}>
                  <Phone className="h-4 w-4" />
                  <span className="sr-only">Call Now</span>
                </Button>
              </Link>
            </MagneticEffect>
            <MagneticEffect>
              <Button className={`rounded-full font-button transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,100,100,0.6)] ${
                isScrolled 
                  ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                  : "bg-white text-black hover:bg-white/90"
              }`}>
                Book Appointment
              </Button>
            </MagneticEffect>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden z-50 p-2 transition-colors ${isScrolled || isMobileMenuOpen ? "text-foreground" : "text-white"}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg md:hidden"
          >
            <nav className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-foreground py-2 border-b border-border/50"
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-4">
                <Link href="tel:+14699807770" className="w-full">
                  <Button variant="outline" className="w-full justify-center rounded-full">
                    <Phone className="h-4 w-4 mr-2" />
                    Call (469) 980-7770
                  </Button>
                </Link>
                <Button className="w-full rounded-full font-button">Book Appointment</Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
