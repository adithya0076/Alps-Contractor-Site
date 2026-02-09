import { Hammer, Facebook, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8 border-t-4 border-primary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-sm">
                <Hammer className="h-6 w-6 text-white" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight">ALPS</span>
            </div>
            <p className="text-secondary-foreground/70 leading-relaxed text-sm">
              New Zealand's premier industrial resin flooring and safety specialists. 
              Delivering durable, high-performance solutions for commercial and industrial environments.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-white uppercase tracking-wider">Services</h3>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li><a href="#" className="hover:text-primary transition-colors">Epoxy Flooring</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Polyurethane Screeds</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Anti-Slip Coatings</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Concrete Repair</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Line Marking</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-white uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-3 text-sm text-secondary-foreground/70">
              <li>0800 RESIN NZ</li>
              <li>info@alpscontractors.co.nz</li>
              <li>Auckland, New Zealand</li>
              <li>
                <div className="flex gap-4 mt-4">
                  <Button size="icon" variant="outline" className="h-8 w-8 rounded-full border-secondary-foreground/20 hover:bg-primary hover:text-white hover:border-primary transition-colors">
                    <Facebook className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="outline" className="h-8 w-8 rounded-full border-secondary-foreground/20 hover:bg-primary hover:text-white hover:border-primary transition-colors">
                    <Linkedin className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="outline" className="h-8 w-8 rounded-full border-secondary-foreground/20 hover:bg-primary hover:text-white hover:border-primary transition-colors">
                    <Instagram className="h-4 w-4" />
                  </Button>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-white uppercase tracking-wider">Stay Updated</h3>
            <p className="text-secondary-foreground/70 text-sm mb-4">
              Subscribe to receive latest project updates and maintenance tips.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-secondary-foreground/10 border border-secondary-foreground/20 rounded px-3 py-2 text-sm w-full focus:outline-none focus:border-primary text-white placeholder:text-secondary-foreground/40"
              />
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-white">
                OK
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-secondary-foreground/50">
          <p>© {new Date().getFullYear()} ALPS Industrial Resin Systems. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
