"use client";

import { motion } from "framer-motion";
import { Star, Award, Users, Heart } from "lucide-react";
import { TiltCard } from "@/components/ui/TiltCard";

const stats = [
  { icon: Heart, value: "Since 2005", label: "Family-Owned Salon" },
  { icon: Award, value: "35+", label: "Years Experience" },
  { icon: Star, value: "Premium", label: "Professional Brands" },
  { icon: Users, value: "For All", label: "Men, Women & Children" },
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function TrustSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="h-full"
            >
              <TiltCard className="flex flex-col items-center text-center p-[2px] rounded-[1.5rem] bg-gradient-to-br from-primary/60 via-secondary/60 to-primary/60 shadow-[0_0_30px_rgba(212,175,55,0.2)] hover:shadow-[0_0_50px_rgba(212,175,55,0.4)] transition-all duration-300 h-full w-full">
                <div className="h-full w-full bg-black rounded-[calc(1.5rem-2px)] p-6 flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center mb-6 text-secondary">
                    <stat.icon className="h-8 w-8" />
                  </div>
              <h3 className="text-3xl md:text-3xl font-heading font-bold text-foreground mb-2">
                {stat.value}
              </h3>
              <p className="text-muted-foreground font-medium">{stat.label}</p>
              </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Brands Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 text-center"
        >
          <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-8">Premium Salon Brands We Use & Recommend</p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 opacity-70">
            {["Joico", "Alterna Haircare", "Aquage", "Professional Styling Tools"].map((brand, i) => (
              <span key={i} className="text-xl md:text-2xl font-heading font-semibold text-foreground/80 tracking-wide">{brand}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
