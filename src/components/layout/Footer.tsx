import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { MagneticEffect } from "@/components/ui/MagneticEffect";

const quickLinks = [
  { name: 'About Us', href: '#about' },
  { name: 'Membership', href: '#membership' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Our Team', href: '#team' },
];

const serviceLinks = [
  { name: 'Haircuts & Styling', href: '#services' },
  { name: 'Hair Color', href: '#services' },
  { name: 'Treatments', href: '#services' },
  { name: 'Extensions', href: '#services' },
  { name: 'Bridal & Special Events', href: '#services' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background text-foreground pt-24 pb-10 relative overflow-hidden mt-20">
      
      {/* Premium Gradient Top Border */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-screen pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJub2lzZUZpbHRlciI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgibm9pc2VGaWx0ZXIpIiBvcGFjaXR5PSIwLjA1Ii8+PC9zdmc+')" }} />

      {/* Abstract Glowing Accent at the bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-primary/10 blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <span className="font-heading text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                D3 Salon
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              We Don&apos;t Just Do Your Hair — We Make You Beautiful.<br/>
              Shine Brighter. Stand Out. Stay Vibrant.
            </p>
            <div className="flex gap-4">
              <MagneticEffect>
                <a href="https://www.instagram.com/d3salon/" target="_blank" rel="noopener noreferrer" className="p-3 bg-card border border-border rounded-full text-foreground hover:border-primary hover:text-primary transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] block">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  <span className="sr-only">Instagram</span>
                </a>
              </MagneticEffect>
              <MagneticEffect>
                <a href="https://www.facebook.com/d3salonlittleelm/" target="_blank" rel="noopener noreferrer" className="p-3 bg-card border border-border rounded-full text-foreground hover:border-secondary hover:text-secondary transition-all duration-300 hover:shadow-[0_0_20px_rgba(247,231,206,0.4)] block">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  <span className="sr-only">Facebook</span>
                </a>
              </MagneticEffect>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-2xl font-semibold mb-6 text-foreground drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">Quick Links</h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-3 group">
                    <span className="h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-4 group-hover:shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-2xl font-semibold mb-6 text-foreground drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">Services</h3>
            <ul className="space-y-4">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-muted-foreground hover:text-secondary transition-colors flex items-center gap-3 group">
                    <span className="h-[2px] w-0 bg-secondary transition-all duration-300 group-hover:w-4 group-hover:shadow-[0_0_8px_rgba(247,231,206,0.8)]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="font-heading text-2xl font-semibold mb-6 text-foreground drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">Contact Us</h3>
            <ul className="space-y-5 mb-8">
              <li className="flex items-start gap-4 text-muted-foreground hover:text-foreground transition-colors group">
                <div className="p-2 rounded-full bg-card border border-border group-hover:border-primary group-hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <span className="mt-1">
                  1717 E Eldorado Pkwy<br />
                  #100<br />
                  Little Elm, TX 75068
                </span>
              </li>
              <li className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
                <div className="p-2 rounded-full bg-card border border-border group-hover:border-secondary group-hover:shadow-[0_0_15px_rgba(247,231,206,0.4)] transition-all">
                  <Phone className="h-4 w-4 text-secondary" />
                </div>
                <a href="tel:+14699807770" className="mt-0.5">(469) 980-7770</a>
              </li>
              <li className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
                <div className="p-2 rounded-full bg-card border border-border group-hover:border-primary group-hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <a href="mailto:d3salon@icloud.com" className="mt-0.5">d3salon@icloud.com</a>
              </li>
            </ul>

            {/* Glowing Gradient Card for Hours */}
            <div className="p-[2px] rounded-[1.5rem] bg-gradient-to-br from-primary/60 via-secondary/60 to-primary/60 shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all duration-500 group">
              <div className="bg-black rounded-[calc(1.5rem-2px)] p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <p className="font-heading font-bold text-lg mb-4 text-foreground flex items-center gap-3 relative z-10">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_8px_rgba(247,231,206,0.8)] animate-pulse" />
                  Hours of Operation
                </p>
                <div className="text-sm text-muted-foreground flex justify-between mb-2 relative z-10">
                  <span>Mon, Sun:</span>
                  <span className="text-primary font-bold">Closed</span>
                </div>
                <div className="text-sm text-muted-foreground flex justify-between mb-2 relative z-10">
                  <span>Tue - Thu:</span>
                  <span className="text-foreground font-medium">10:00 AM - 7:00 PM</span>
                </div>
                <div className="text-sm text-muted-foreground flex justify-between mb-2 relative z-10">
                  <span>Friday:</span>
                  <span className="text-foreground font-medium">10:00 AM - 6:00 PM</span>
                </div>
                <div className="text-sm text-muted-foreground flex justify-between relative z-10">
                  <span>Saturday:</span>
                  <span className="text-foreground font-medium">9:00 AM - 5:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-muted-foreground text-sm font-medium">
            &copy; {currentYear} D3 Salon. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm font-medium">
            <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-muted-foreground hover:text-secondary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
