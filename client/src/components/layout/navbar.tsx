import { useState, useEffect } from "react";
import { Link } from "wouter";
import { ContactDialog } from "@/components/contact-dialog";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Mail, Hammer, Construction } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Industrial Resin", href: "/#services" },
  { label: "Contractors", href: "/#contractors" },
  { label: "Commercial", href: "/#commercial" },
  { label: "Maintenance", href: "/#maintenance" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-secondary text-secondary-foreground py-2 px-4 hidden md:block">
        <div className="container mx-auto flex justify-between items-center text-sm font-medium">
          <div className="flex gap-6">
            <div className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
              <Phone className="h-4 w-4 text-primary" />
              <span>0800 RESIN NZ</span>
            </div>
            <div className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
              <Mail className="h-4 w-4 text-primary" />
              <span>info@alpscontractors.co.nz</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-primary">
            <Construction className="h-4 w-4" />
            <span className="uppercase tracking-widest text-xs font-bold">Specialist Applicators</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header 
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300 border-b border-transparent",
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-md py-2 border-border/50" : "bg-white py-4"
        )}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo Area */}
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="bg-primary p-2 rounded-sm transform group-hover:-rotate-3 transition-transform duration-300">
                <Hammer className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-2xl tracking-tight leading-none text-secondary">
                  ALPS
                </span>
                <span className="font-sans text-[10px] tracking-widest uppercase text-muted-foreground font-semibold">
                  Industrial Resin Systems
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className="text-sm font-bold uppercase tracking-wide text-secondary/80 hover:text-primary transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
            <ContactDialog>
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wide shadow-lg shadow-primary/25 hover:-translate-y-0.5 transition-all">
                Get a Quote
              </Button>
            </ContactDialog>
          </nav>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] border-l-primary/20">
              <div className="flex flex-col gap-8 mt-8">
                <div className="flex items-center gap-3 border-b pb-4">
                  <div className="bg-primary p-2 rounded-sm">
                    <Hammer className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-display font-bold text-xl text-secondary">ALPS</span>
                </div>
                
                <div className="flex flex-col gap-4">
                  {NAV_ITEMS.map((item) => (
                    <a 
                      key={item.label} 
                      href={item.href}
                      className="text-lg font-medium text-foreground/80 hover:text-primary transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>

                <ContactDialog>
                  <Button className="w-full bg-primary text-white font-bold uppercase mt-4">
                    Get a Quote
                  </Button>
                </ContactDialog>

                <div className="mt-auto pt-8 border-t">
                  <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" /> 0800 RESIN NZ
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" /> info@alpscontractors.co.nz
                    </div>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}
