"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";

const benefits = [
  "35+ years of industry experience",
  "Professional styling for the whole family",
  "Personalized style consultations",
  "Affordable professional services",
  "Warm, welcoming environment",
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 scroll-mt-24 bg-muted/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2069&auto=format&fit=crop"
                alt="Stylist working on client's hair"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10" />
            </div>
            
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-8 -right-8 bg-background p-6 rounded-2xl shadow-xl border border-border max-w-[240px] hidden md:block"
            >
              <div className="flex items-center gap-4 mb-2">
                <div className="text-secondary font-heading font-bold text-4xl drop-shadow-[0_0_10px_rgba(247,231,206,0.6)]">35+</div>
                <div className="text-sm font-medium leading-tight text-foreground/80">Years of<br />Experience</div>
              </div>
              <p className="text-sm text-muted-foreground">Serving Little Elm and North Dallas since 2005.</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <span className="text-secondary font-medium tracking-widest uppercase mb-4 block drop-shadow-[0_0_15px_rgba(247,231,206,0.6)]">
              Our Story
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6 leading-tight">
              Elevating Your Beauty Experience
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              D3 Salon is a family-owned salon serving Little Elm and the North Dallas region since 2005. Our mission is simple: Help every guest look and feel their absolute best. 
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              With more than 35 years of industry experience, our team provides professional salon services in a warm, welcoming environment where relationships matter. Every appointment begins with a personalized consultation, allowing our stylists to understand each guest's unique style and beauty goals. We believe great hair should not cost a fortune, which is why we offer professional salon services and products at affordable prices.
            </p>

            <ul className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="h-6 w-6 text-secondary shrink-0" />
                  <span className="text-foreground font-medium text-lg">{benefit}</span>
                </motion.li>
              ))}
            </ul>

            <div className="flex">
              <Button size="lg" className="rounded-full font-button bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 h-auto group transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.6)]">
                Discover More
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
