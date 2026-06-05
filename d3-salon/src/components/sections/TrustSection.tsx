"use client";

import { motion } from "framer-motion";
import { Star, Award, Users, Heart } from "lucide-react";
import { TiltCard } from "@/components/ui/TiltCard";

const stats = [
  { icon: Award, value: "10+", label: "Professional Stylists" },
  { icon: Star, value: "100%", label: "Premium Products" },
  { icon: Heart, value: "5-Star", label: "Personalized Service" },
  { icon: Users, value: "5k+", label: "Happy Clients" },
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
              <TiltCard className="flex flex-col items-center text-center p-[2px] rounded-[1.5rem] bg-gradient-to-br from-red-500 via-pink-500 to-orange-500 shadow-[0_0_30px_rgba(255,100,100,0.4)] hover:shadow-[0_0_50px_rgba(255,100,100,0.6)] transition-all duration-300 h-full w-full">
                <div className="h-full w-full bg-black rounded-[calc(1.5rem-2px)] p-6 flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center mb-6 text-secondary">
                    <stat.icon className="h-8 w-8" />
                  </div>
              <h3 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">
                {stat.value}
              </h3>
              <p className="text-muted-foreground font-medium">{stat.label}</p>
              </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
