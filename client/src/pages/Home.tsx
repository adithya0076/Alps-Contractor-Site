import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ConstructionBanner } from "@/components/layout/construction-banner";
import { ContactDialog } from "@/components/contact-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle2, 
  ShieldCheck, 
  Warehouse, 
  Factory, 
  ArrowRight,
  Droplets,
  Layers,
  Zap
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <ConstructionBanner />
      <Navbar />

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="relative min-h-[85vh] flex items-center bg-secondary overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            {/* Unsplash image: Industrial warehouse floor or epoxy application */}
            <img 
              src="https://images.unsplash.com/photo-1590644365607-1c5a29d1a643?q=80&w=2070&auto=format&fit=crop" 
              alt="Industrial flooring background" 
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-transparent" />
          </div>

          <div className="container mx-auto px-4 relative z-10 pt-12">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  <span className="text-primary font-bold uppercase text-xs tracking-wider">
                    NZ Trusted Industrial Experts
                  </span>
                </div>

                <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-white leading-[0.9] mb-6 uppercase">
                  Precision <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-300">
                    Resin Systems
                  </span>
                </h1>

                <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed font-light">
                  New Zealand's leading specialists in industrial flooring, anti-slip coatings, 
                  and concrete protection. Engineered for durability, safety, and performance.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <ContactDialog>
                    <Button className="h-14 px-8 text-lg font-bold uppercase tracking-wider bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/20 rounded-md transition-transform hover:-translate-y-1">
                      Get a Free Quote
                    </Button>
                  </ContactDialog>
                  <Button variant="outline" className="h-14 px-8 text-lg font-bold uppercase tracking-wider border-white/20 text-white hover:bg-white/10 hover:text-white rounded-md">
                    View Services
                  </Button>
                </div>

                {/* Trust Indicators */}
                <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap gap-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-display font-bold text-white leading-none">15+</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider">Years Experience</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-display font-bold text-white leading-none">100%</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider">Satisfaction</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
          
          {/* Scroll Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-2"
          >
            <span className="text-[10px] uppercase tracking-widest">Scroll</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
          </motion.div>
        </section>

        {/* SERVICES PREVIEW */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-2 block">Our Expertise</span>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-secondary mb-4">Engineered Solutions</h2>
              <div className="w-20 h-1 bg-primary mx-auto mb-6" />
              <p className="text-muted-foreground">
                From food processing plants to heavy manufacturing, we deliver flooring systems 
                that withstand the toughest conditions while meeting all safety regulations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Layers className="w-10 h-10 text-primary" />,
                  title: "Epoxy Flooring",
                  desc: "Seamless, high-gloss finishes ideal for warehouses, showrooms, and commercial spaces requiring durability."
                },
                {
                  icon: <Droplets className="w-10 h-10 text-primary" />,
                  title: "Polyurethane Screeds",
                  desc: "Heavy-duty, chemical-resistant systems designed for food production and aggressive industrial environments."
                },
                {
                  icon: <Zap className="w-10 h-10 text-primary" />,
                  title: "Anti-Slip Safety",
                  desc: "Customized slip-resistant textures to ensure staff safety in wet or oily conditions, fully compliant."
                }
              ].map((service, idx) => (
                <Card key={idx} className="group hover:shadow-xl transition-all duration-300 border-none shadow-md bg-white overflow-hidden">
                  <CardContent className="p-8">
                    <div className="mb-6 bg-secondary/5 w-20 h-20 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      {service.icon}
                    </div>
                    <h3 className="font-display font-bold text-2xl text-secondary mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {service.desc}
                    </p>
                    <div className="flex items-center text-primary font-bold uppercase text-sm tracking-wide group-hover:gap-2 transition-all cursor-pointer">
                      Learn More <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* SECTORS SECTION - Dark */}
        <section className="py-24 bg-secondary text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 pointer-events-none" />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-primary font-bold uppercase tracking-widest text-sm mb-2 block">Sectors We Serve</span>
                <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">Built For Industry</h2>
                <p className="text-gray-400 mb-8 text-lg leading-relaxed">
                  We understand the unique challenges of different industrial environments. 
                  Our team brings specialized knowledge to every project, ensuring minimal downtime 
                  and maximum longevity.
                </p>

                <div className="space-y-6">
                  {[
                    "Food & Beverage Processing",
                    "Automotive Workshops",
                    "Pharmaceutical Manufacturing",
                    "Warehousing & Logistics",
                    "Commercial Kitchens"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                        <Factory className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-bold text-lg group-hover:text-primary transition-colors">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 rounded-lg" />
                {/* Unsplash image: Pharmaceutical or clean factory floor */}
                <img 
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop" 
                  alt="Industrial application" 
                  className="relative rounded-lg shadow-2xl w-full h-auto grayscale hover:grayscale-0 transition-all duration-500"
                />
                
                <div className="absolute bottom-8 left-8 bg-white text-secondary p-6 rounded shadow-xl max-w-xs hidden md:block">
                  <div className="text-4xl font-display font-bold text-primary mb-1">5 Year</div>
                  <div className="font-bold uppercase tracking-wider text-sm">Warranty Guarantee</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-24 bg-gradient-to-br from-gray-100 to-gray-200">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <Badge className="bg-primary hover:bg-primary mb-6 px-4 py-1 text-sm uppercase">Ready to Start?</Badge>
            <h2 className="font-display font-bold text-4xl md:text-6xl text-secondary mb-6">
              Let's Discuss Your Project
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Whether you need a quick repair or a complete facility flooring overhaul, 
              our team is ready to provide expert advice and a competitive quote.
            </p>
            <ContactDialog>
              <Button className="h-16 px-12 text-xl font-bold uppercase tracking-wider bg-secondary hover:bg-secondary/90 text-white shadow-2xl shadow-secondary/30 rounded-md">
                Get Your Free Quote
              </Button>
            </ContactDialog>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
