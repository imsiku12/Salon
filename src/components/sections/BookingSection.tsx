"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Calendar } from "lucide-react";

export function BookingSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="booking" className="py-24 scroll-mt-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto p-[2px] rounded-[3rem] bg-gradient-to-r from-primary/60 via-secondary/60 to-primary/60 shadow-[0_0_40px_rgba(212,175,55,0.2)] hover:shadow-[0_0_60px_rgba(212,175,55,0.4)] transition-shadow duration-500">
          <div className="w-full h-full bg-black rounded-[calc(3rem-2px)] p-8 md:p-16 flex flex-col lg:flex-row gap-16 relative overflow-hidden">
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="lg:w-5/12 relative z-10 flex flex-col justify-center">
            <span className="text-secondary font-medium tracking-widest uppercase mb-4 block drop-shadow-[0_0_15px_rgba(247,231,206,0.6)]">
              Reservation
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6 leading-tight">
              Book Your Appointment
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Ready for your transformation? Secure your spot with our expert stylists and experience luxury hair care.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 text-secondary">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg text-foreground">Flexible Scheduling</h4>
                  <p className="text-muted-foreground">Find a time that works perfectly for your schedule.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-7/12 relative z-10">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 bg-background p-8 rounded-2xl border border-border shadow-sm"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Full Name</label>
                      <input type="text" required className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all" placeholder="Jane Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Phone Number</label>
                      <input type="tel" required className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all" placeholder="(555) 000-0000" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email Address</label>
                    <input type="email" required className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all" placeholder="jane@example.com" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Service</label>
                    <select required className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all text-foreground">
                      <option value="">Select a service...</option>
                      <option value="coloring">Hair Coloring</option>
                      <option value="womens-styling">Women's Haircuts & Styling</option>
                      <option value="mens-grooming">Men's Grooming</option>
                      <option value="childrens">Children's Haircuts</option>
                      <option value="treatments">Hair Treatments</option>
                      <option value="waxing">Facial Waxing</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Preferred Date</label>
                      <input type="date" required className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Preferred Time</label>
                      <input type="time" required className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Additional Notes</label>
                    <textarea rows={3} className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all resize-none" placeholder="Any special requests or details we should know?"></textarea>
                  </div>

                  <Button type="submit" size="lg" className="w-full rounded-xl font-button bg-primary text-primary-foreground hover:bg-primary/90 text-lg h-14">
                    Confirm Appointment
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full min-h-[500px] bg-background rounded-2xl border border-border shadow-sm p-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="h-24 w-24 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600"
                  >
                    <CheckCircle2 className="h-12 w-12" />
                  </motion.div>
                  <h3 className="text-3xl font-heading font-bold text-foreground mb-4">Request Received!</h3>
                  <p className="text-muted-foreground text-lg mb-8 max-w-md">
                    Thank you for choosing D3 Salon. We'll be in touch shortly to confirm your appointment details.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline" className="rounded-full">
                    Book Another Appointment
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
