import { motion } from "framer-motion";
import { ContactDialog } from "@/components/contact-dialog";
import { Button } from "@/components/ui/button";
import logoAlps from "@assets/social+logo-1920w_1770614032067.jpg";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#0f172a] overflow-hidden relative">
      <main className="flex-grow flex flex-col items-center justify-center container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          {/* Logo Branding */}
          <div className="mb-16">
            <img 
              src={logoAlps} 
              alt="ALPS Industrial Resin Systems" 
              className="h-32 md:h-48 mx-auto object-contain brightness-0 invert" 
            />
          </div>

          {/* Construction Badge */}
          <div className="inline-flex items-center gap-2 bg-[#FF6B00]/10 border border-[#FF6B00]/20 rounded-full px-6 py-2 mb-12 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B00]"></span>
            </span>
            <span className="text-[#FF6B00] font-bold uppercase text-sm tracking-widest">
              New Website Under Construction
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display font-bold text-6xl md:text-9xl text-white leading-[0.85] mb-8 uppercase tracking-tighter">
            We're Building <br />
            <span className="text-[#FF6B00]">
              Something Stronger.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
            New Zealand's industrial resin and safety specialists. Our new digital home is currently under development to serve you better.
          </p>

          <div className="flex flex-col items-center justify-center gap-8">
            <ContactDialog>
              <Button className="h-16 px-12 text-xl font-bold uppercase tracking-widest bg-[#FF6B00] hover:bg-[#e66000] text-white rounded-none transition-all shadow-xl shadow-[#FF6B00]/20">
                Get a Quote
              </Button>
            </ContactDialog>
          </div>
        </motion.div>
      </main>

      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none z-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:30px_30px]" />
    </div>
  );
}
