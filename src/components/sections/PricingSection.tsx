"use client";

import { motion } from "framer-motion";

const pricingData = [
  { name: "All Over Color", price: "$70–$90" },
  { name: "Color with Partial Highlight", price: "$120–$140" },
  { name: "Global Blonde", price: "$130–$140" },
  { name: "Full Foil Highlight", price: "$110–$125" },
  { name: "Hairline & Part Highlight", price: "$55–$65" },
  { name: "Partial Highlight", price: "$90–$105" },
  { name: "Partial Hair Color", price: "$35" },
  { name: "Color Retouch", price: "$65–$70" },
  { name: "Color with Full Highlight", price: "$145–$165" },
  { name: "Demi Color", price: "$50–$60" },
  { name: "Ombre / Balayage", price: "Starting at $180" },
  { name: "Fantasy Color", price: "Consultation Required" },
  { name: "Toner", price: "$30" },
  { name: "Women's Cut & Style", price: "$50–$60" },
  { name: "Men's Haircut", price: "$35" },
  { name: "Boy's Haircut", price: "$20" },
  { name: "Girl's Haircut", price: "$35" },
  { name: "Partial Haircut", price: "$30" },
  { name: "Perm", price: "$100" },
  { name: "Shampoo & Blow Dry", price: "$35" },
  { name: "Shampoo, Blow Dry & Curling", price: "$50" },
  { name: "Shampoo & Blow Dry (55+)", price: "$25" },
  { name: "Shampoo & Blow Dry with Iron", price: "$50" },
  { name: "Updo", price: "$50" },
  { name: "Formal Updo", price: "Consultation Required" },
  { name: "Eyebrow Wax", price: "$12" },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-muted/10 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-medium tracking-widest uppercase mb-4 block drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]"
          >
            Investment
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6"
          >
            Service Pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            We believe great hair should not cost a fortune, which is why we offer professional salon services and products at affordable prices.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto bg-card border border-border p-8 md:p-12 rounded-3xl shadow-2xl relative"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <div className="absolute -inset-[1px] bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 rounded-3xl pointer-events-none -z-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {pricingData.map((item, index) => (
              <div key={index} className="flex justify-between items-center group">
                <span className="text-foreground/90 font-medium group-hover:text-primary transition-colors duration-300">
                  {item.name}
                </span>
                <div className="flex-1 mx-4 border-b border-dashed border-border/60 group-hover:border-primary/40 transition-colors duration-300 relative top-1"></div>
                <span className="text-foreground font-semibold shrink-0">
                  {item.price}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center border-t border-border/50 pt-8">
            <p className="text-sm text-muted-foreground italic">
              *Prices are starting prices and may vary depending on service complexity, hair length, and density.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
