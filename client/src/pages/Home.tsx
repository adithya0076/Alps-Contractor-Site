import { motion } from "framer-motion";
import { ContactDialog } from "@/components/contact-dialog";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Mail, Phone, Globe } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-secondary overflow-hidden relative">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1590644365607-1c5a29d1a643?q=80&w=2070&auto=format&fit=crop" 
          alt="Industrial flooring background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-secondary to-secondary" />
      </div>

      <main className="flex-grow flex flex-col items-center justify-center container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          {/* Logo/Branding */}
          <div className="mb-12 flex flex-col items-center">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-1 bg-primary" />
              <span className="text-4xl md:text-5xl font-display font-black text-white tracking-tighter uppercase italic">
                ALPS
              </span>
              <div className="w-12 h-1 bg-primary" />
            </div>
            <span className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-[0.3em]">
              Industrial Resin Systems
            </span>
          </div>

          {/* Construction Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-6 py-2 mb-8 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-primary font-black uppercase text-sm tracking-widest">
              New Website Under Construction
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display font-bold text-5xl md:text-8xl text-white leading-[0.85] mb-8 uppercase tracking-tighter">
            We're Building <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
              Something Stronger.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
            New Zealand's industrial resin and safety specialists. Our new digital home is currently under development to serve you better.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <ContactDialog>
              <Button className="h-16 px-10 text-xl font-black uppercase tracking-widest bg-primary hover:bg-primary/90 text-white shadow-2xl shadow-primary/40 rounded-none transition-all hover:scale-105 active:scale-95">
                Request a Quote
              </Button>
            </ContactDialog>
            
            <div className="flex items-center gap-2 text-white/60 font-mono text-sm uppercase tracking-widest bg-white/5 px-4 py-2 rounded">
              <Globe className="w-4 h-4 text-primary" />
              alpscontractors.co.nz
            </div>
          </div>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/10">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary border border-white/10">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">Call Us Today</div>
              <div className="text-white font-bold">0800 754 773</div>
            </div>
            
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary border border-white/10">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">Email Enquiries</div>
              <div className="text-white font-bold">info@alps-contractors.co.nz</div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary border border-white/10">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">NZ Trusted</div>
              <div className="text-white font-bold">Industrial Resin Experts</div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Subtle Overlay Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
    </div>
  );
}
