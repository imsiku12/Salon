"use client";

import { motion } from "framer-motion";

const team = [
  {
    id: 1,
    name: "Debbe Hadfield",
    specialty: "Owner & Industry Leader",
    experience: "Since 1991",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
    social: { instagram: "#", linkedin: "#" }
  },
  {
    id: 2,
    name: "Cindy Palmer",
    specialty: "Professional Stylist",
    experience: "Master Stylist",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800&auto=format&fit=crop",
    social: { instagram: "#", linkedin: "#" }
  },
  {
    id: 3,
    name: "Mackenzie Smith",
    specialty: "Professional Stylist",
    experience: "Master Colorist",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
    social: { instagram: "#", linkedin: "#" }
  },
  {
    id: 4,
    name: "Madison Childers",
    specialty: "Professional Stylist",
    experience: "Balayage Specialist",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
    social: { instagram: "#", linkedin: "#" }
  },
  {
    id: 5,
    name: "Mary Pat",
    specialty: "Professional Stylist",
    experience: "Senior Stylist",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=800&auto=format&fit=crop",
    social: { instagram: "#", linkedin: "#" }
  },
  {
    id: 6,
    name: "Rene Tompkins",
    specialty: "Professional Stylist",
    experience: "Senior Stylist",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
    social: { instagram: "#", linkedin: "#" }
  },
  {
    id: 7,
    name: "Shanyia Parker",
    specialty: "Professional Stylist",
    experience: "Stylist",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=800&auto=format&fit=crop",
    social: { instagram: "#", linkedin: "#" }
  },
  {
    id: 8,
    name: "Tony Hadfield",
    specialty: "Professional Stylist",
    experience: "Stylist",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
    social: { instagram: "#", linkedin: "#" }
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function TeamSection() {
  return (
    <section id="team" className="py-24 scroll-mt-24 bg-muted/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-secondary font-medium tracking-widest uppercase mb-4 block"
          >
            The Artists
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6"
          >
            Meet Our Master Stylists
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground mb-8"
          >
            Our carefully selected team of professionals brings passion, precision, and years of experience to every client.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-border p-8 rounded-3xl shadow-xl text-left mb-16 relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
            <h3 className="text-2xl font-heading font-bold text-foreground mb-3">About Debbe Hadfield, Owner</h3>
            <p className="text-muted-foreground leading-relaxed relative z-10">
              Debbe Hadfield is a Texas native and industry leader since 1991. Her passion is helping clients look and feel beautiful while leading a team of dedicated professionals in a family-focused environment.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {team.map((member) => (
            <motion.div key={member.id} variants={itemVariants} className="group relative">
              <div className="relative overflow-hidden rounded-[2rem] aspect-[3/4] mb-6 shadow-xl">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Overlay with Socials */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex justify-center gap-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <a href={member.social.instagram} className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-secondary hover:text-secondary-foreground transition-colors">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                    </a>
                    <a href={member.social.linkedin} className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-secondary hover:text-secondary-foreground transition-colors">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-2xl font-heading font-bold text-foreground mb-1">{member.name}</h3>
                <p className="text-secondary font-medium mb-1 uppercase tracking-wider text-sm">{member.specialty}</p>
                <p className="text-muted-foreground text-sm">{member.experience}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
