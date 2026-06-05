"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Scissors, Palette, Sparkles, Crown, ArrowRight } from "lucide-react";
import { TiltCard } from "@/components/ui/TiltCard";

const services = [
  {
    title: "Hair Coloring",
    icon: Palette,
    description: "Explore stunning color transformations and expert applications.",
    items: ["Full & Partial Color", "Highlights & Foils", "Global Blonde", "Ombre & Balayage", "Fantasy Color"],
  },
  {
    title: "Women's Styling",
    icon: Scissors,
    description: "Precision cuts and styling tailored to your unique features.",
    items: ["Women's Cut & Style", "Shampoo & Blow Dry", "Blow Dry & Curling", "Updos", "Formal Styling"],
  },
  {
    title: "Men's Grooming",
    icon: Crown,
    description: "Professional cuts and grooming for the modern man.",
    items: ["Men's Haircuts", "Styling", "Professional Consultation"],
  },
  {
    title: "Children's Haircuts",
    icon: Sparkles,
    description: "Friendly and patient haircuts for your little ones.",
    items: ["Boy's Haircut", "Girl's Haircut"],
  },
  {
    title: "Hair Treatments",
    icon: Sparkles,
    description: "Revitalizing treatments to restore health and shine to your hair.",
    items: ["Deep Conditioning", "Blonde Conditioning", "Perm Services"],
  },
  {
    title: "Facial Waxing",
    icon: Sparkles,
    description: "Gentle and precise facial waxing services.",
    items: ["Eyebrow Wax", "Lip Wax", "Chin Wax", "Facial Waxing"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function ServicesSection() {
  return (
    <section id="services" className="py-24 scroll-mt-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-secondary font-medium tracking-widest uppercase mb-4 block drop-shadow-[0_0_15px_rgba(247,231,206,0.6)]"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6"
          >
            Premium Beauty Offerings
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Experience the pinnacle of hair care with our comprehensive range of luxury services, performed by industry-leading professionals.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="h-full"
            >
              <TiltCard className="h-full group relative flex flex-col p-[2px] rounded-[1.5rem] bg-gradient-to-br from-primary/60 via-secondary/60 to-primary/60 transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.2)] hover:shadow-[0_0_50px_rgba(212,175,55,0.5)] overflow-hidden">
                <div className="h-full w-full bg-black rounded-[calc(1.5rem-2px)] p-8 flex flex-col relative overflow-hidden">
                  {/* Hover Background Effect */}
                  <div className="absolute inset-0 bg-secondary/10 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
              
              <div className="relative z-10">
                <div className="h-14 w-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-secondary group-hover:text-secondary-foreground transition-all duration-300">
                  <service.icon className="h-7 w-7" />
                </div>
                
                <h3 className="text-2xl font-heading font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 min-h-[80px]">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-8 flex-1">
                  {service.items.map((item, i) => (
                    <li key={i} className="text-foreground/80 font-medium flex items-center before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-secondary before:mr-2">
                      {item}
                    </li>
                  ))}
                </ul>
                
                <div className="mt-auto">
                  <Button variant="ghost" className="p-0 font-button text-foreground group-hover:text-secondary transition-colors uppercase tracking-wider text-sm font-bold flex items-center hover:bg-transparent">
                    Book Service
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
                </div>
              </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
