"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Regular Client",
    content: "Absolutely phenomenal experience! The team at D3 Salon took my vague ideas and completely transformed my hair. The balayage is flawless, and the entire staff made me feel like royalty from the moment I walked in.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Emily Rodriguez",
    role: "Bridal Client",
    content: "I booked D3 for my wedding day, and it was the best decision I made. They styled my hair exactly how I pictured it, and it lasted all night long through dancing and humidity. True professionals!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Amanda Chen",
    role: "Color Correction Client",
    content: "After a disaster at another salon, D3 saved my hair. Their color specialists are true artists who understand exactly how to correct and treat damaged hair. My hair has never looked or felt healthier.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 scroll-mt-24 bg-muted/10 overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-medium tracking-widest uppercase mb-4 block drop-shadow-[0_0_15px_rgba(255,100,100,0.8)]">
            Success Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">
            Client Experiences
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Read what our valued clients have to say about their D3 Salon experience.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 z-20">
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full bg-background/10 hover:bg-secondary text-primary-foreground hover:text-secondary-foreground transition-all backdrop-blur-sm border border-primary-foreground/20 hover:border-transparent"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          </div>

          <div className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 z-20">
            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full bg-background/10 hover:bg-secondary text-primary-foreground hover:text-secondary-foreground transition-all backdrop-blur-sm border border-primary-foreground/20 hover:border-transparent"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <div className="bg-card border border-border/50 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative">
            <Quote className="absolute top-8 left-8 h-20 w-20 text-secondary/20 -z-10" />
            
            <div className="min-h-[250px] flex items-center justify-center text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center"
                >
                  <div className="flex gap-1 mb-8">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 fill-secondary text-secondary" />
                    ))}
                  </div>
                  
                  <p className="text-2xl md:text-3xl font-heading leading-relaxed mb-10 font-medium">
                    "{testimonials[currentIndex].content}"
                  </p>
                  
                  <div className="flex items-center gap-4 text-left">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="h-16 w-16 rounded-full border-2 border-secondary object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-lg">{testimonials[currentIndex].name}</h4>
                      <p className="text-secondary">{testimonials[currentIndex].role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "w-10 bg-secondary" : "w-2 bg-border hover:bg-muted-foreground/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
