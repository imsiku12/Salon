"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TiltCard } from "@/components/ui/TiltCard";

const memberships = [
  {
    name: "Silver",
    price: "99",
    description: "Essential maintenance for your beauty routine.",
    features: [
      "2 Blowouts per month",
      "10% off retail products",
      "Priority booking access",
      "Complimentary deep conditioning on birthday",
    ],
    popular: false,
  },
  {
    name: "Gold",
    price: "199",
    description: "The perfect balance of luxury and regular upkeep.",
    features: [
      "4 Blowouts per month",
      "1 Root touch-up or gloss",
      "15% off retail products",
      "VIP booking access",
      "Complimentary birthday styling session",
    ],
    popular: true,
  },
  {
    name: "Platinum",
    price: "299",
    description: "Ultimate VIP access to all premium salon services.",
    features: [
      "Unlimited Blowouts",
      "1 Full color or highlight session",
      "20% off all retail products",
      "Exclusive VIP event invitations",
      "Free premium treatments with every visit",
    ],
    popular: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function MembershipSection() {
  return (
    <section id="membership" className="py-24 scroll-mt-24 bg-background relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-secondary/5 blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-secondary font-medium tracking-widest uppercase mb-4 block drop-shadow-[0_0_15px_rgba(255,100,100,0.8)]"
          >
            VIP Access
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6"
          >
            Salon Memberships
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-lg text-muted-foreground"
          >
            Elevate your lifestyle with our exclusive membership tiers. Enjoy unlimited perks, priority booking, and premium treatments at exceptional value.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
        >
          {memberships.map((tier, index) => (
            <motion.div
              key={tier.name}
              variants={itemVariants}
              className={`h-full ${tier.popular ? "lg:-translate-y-4" : ""}`}
            >
              <TiltCard className={`h-full group relative flex flex-col p-[2px] rounded-[1.5rem] bg-gradient-to-br from-red-500 via-pink-500 to-orange-500 transition-all duration-300 shadow-[0_0_30px_rgba(255,100,100,0.4)] hover:shadow-[0_0_50px_rgba(255,100,100,0.6)] overflow-hidden ${tier.popular ? "scale-105 z-10" : "scale-100"}`}>
                <div className="h-full w-full bg-black rounded-[calc(1.5rem-2px)] p-8 flex flex-col relative overflow-hidden">
                  
                  {tier.popular && (
                    <div className="absolute top-0 right-0 bg-secondary text-secondary-foreground text-xs font-bold uppercase tracking-widest py-1 px-4 rounded-bl-lg rounded-tr-[calc(1.5rem-2px)] shadow-[0_0_15px_rgba(0,255,102,0.6)] flex items-center gap-1 z-20">
                      <Star className="h-3 w-3 fill-current" /> Most Popular
                    </div>
                  )}

                  {/* Hover Background Effect */}
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-secondary/5 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                  
                  <div className="relative z-10 flex flex-col h-full">
                    <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
                      {tier.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-6 h-10">
                      {tier.description}
                    </p>
                    <div className="mb-8">
                      <span className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary drop-shadow-[0_0_10px_rgba(0,240,255,0.3)]">
                        ${tier.price}
                      </span>
                      <span className="text-muted-foreground ml-2">/ month</span>
                    </div>

                    <ul className="space-y-4 mb-8 flex-grow">
                      {tier.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5 drop-shadow-[0_0_5px_rgba(0,255,102,0.8)]" />
                          <span className="text-foreground/90 text-sm leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button className="w-full rounded-full font-button bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] group-hover:bg-secondary group-hover:text-secondary-foreground mt-auto">
                      Join {tier.name}
                    </Button>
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
