"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Calendar } from "lucide-react";
import { useRef } from "react";

import { MagneticEffect } from "@/components/ui/MagneticEffect";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden flex items-center justify-center pt-20">
      {/* Interactive Neon Background */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 z-0 bg-background overflow-hidden"
      >
        <BackgroundGradientAnimation
          gradientBackgroundStart="rgb(5, 11, 20)"
          gradientBackgroundEnd="rgb(5, 11, 20)"
          firstColor="0, 240, 255"
          secondColor="0, 255, 102"
          thirdColor="0, 200, 255"
          fourthColor="0, 255, 150"
          fifthColor="0, 180, 255"
          pointerColor="0, 240, 255"
          size="50%"
          blendingValue="screen"
          className="absolute inset-0 z-0"
        />
        
        {/* Faint Classic Background Image */}
        <div className="absolute inset-0 z-0 opacity-[0.15] mix-blend-luminosity pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2574&auto=format&fit=crop"
            alt="Classic Salon Background"
            className="w-full h-full object-cover grayscale"
          />
        </div>
        
        {/* Noise Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-screen pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJub2lzZUZpbHRlciI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgibm9pc2VGaWx0ZXIpIiBvcGFjaXR5PSIwLjA1Ii8+PC9zdmc+')" }} />
        
        {/* Gradient fade into the next section */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background z-10" />
      </motion.div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-secondary font-medium tracking-widest uppercase mb-4 block">
            Welcome to Premium
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white max-w-4xl mb-6 leading-tight"
        >
          D3 Salon — Where Beauty Meets Confidence
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-white/90 max-w-2xl mb-10"
        >
          Premium hair styling, color, treatments, and beauty services crafted to elevate your look.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <MagneticEffect>
            <Button size="lg" className="rounded-full font-button bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6 h-auto transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,100,100,0.6)]">
              <Calendar className="mr-2 h-5 w-5" />
              Book Appointment
            </Button>
          </MagneticEffect>
          <a href="tel:+14699807770">
            <MagneticEffect>
              <Button size="lg" variant="outline" className="rounded-full font-button bg-white/10 text-white border-white hover:bg-white hover:text-black text-lg px-8 py-6 h-auto w-full sm:w-auto transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,100,100,0.6)]">
                <Phone className="mr-2 h-5 w-5" />
                Call Now
              </Button>
            </MagneticEffect>
          </a>
        </motion.div>
      </div>


    </section>
  );
}
