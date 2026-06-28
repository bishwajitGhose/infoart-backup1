import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, Shield, Globe, Cpu } from "lucide-react";

export default function Home() {
  // Ensure we are in dark mode for the deep forest feel
  useEffect(() => {
    document.documentElement.classList.add("dark");
    return () => document.documentElement.classList.remove("dark");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Leaf className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-serif text-xl font-medium tracking-tight">Carbon</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#mission" className="hover:text-foreground transition-colors">Mission</a>
            <a href="#technology" className="hover:text-foreground transition-colors">Technology</a>
            <a href="#impact" className="hover:text-foreground transition-colors">Impact</a>
            <a href="#partners" className="hover:text-foreground transition-colors">Partners</a>
          </div>
          <div>
            <Button className="rounded-full px-6 font-medium" data-testid="button-nav-cta">
              Get Involved
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero.png" 
            alt="Ancient towering redwood forest" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.1] mb-6">
              Geologic time, <br className="hidden md:block"/>
              <span className="text-primary">industrial scale.</span>
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed font-light">
              We capture CO₂ from the atmosphere and return it to the earth. 
              Permanent removal. No compromises.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="rounded-full px-8 text-base h-14" data-testid="button-hero-primary">
              See Our Technology <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 text-base h-14 border-border/50 bg-background/50 backdrop-blur" data-testid="button-hero-secondary">
              Read the Manifesto
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section id="mission" className="py-32 bg-background relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-3xl md:text-5xl font-medium leading-tight mb-12">
              The math is simple. <br/> The execution is everything.
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-light text-left md:text-center">
              Stopping emissions isn't enough. To stabilize the climate, we must actively remove historical carbon from the atmosphere. Carbon builds monumental infrastructure that mimics the earth's natural geologic processes, accelerating them by a factor of a million. We don't plant trees to be cut down; we turn air into stone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Technology / How it works */}
      <section id="technology" className="py-32 border-t border-border/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-primary font-mono text-sm uppercase tracking-wider mb-4 block">01 / The Facility</span>
              <h2 className="font-serif text-4xl md:text-5xl font-medium mb-6">Direct Air Capture</h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed font-light">
                Our massive fan arrays pull in atmospheric air, passing it through specialized filters that bind with CO₂. Powered entirely by zero-emission geothermal energy, our facilities are designed to operate quietly and continuously in the world's most remote locations.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-primary mt-1" />
                  <span className="text-muted-foreground">Zero-emission operational footprint</span>
                </li>
                <li className="flex items-start gap-3">
                  <Cpu className="w-5 h-5 text-primary mt-1" />
                  <span className="text-muted-foreground">Proprietary high-efficiency sorbent filters</span>
                </li>
                <li className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-primary mt-1" />
                  <span className="text-muted-foreground">Modular, globally scalable architecture</span>
                </li>
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative h-[600px] rounded-2xl overflow-hidden"
            >
              <img 
                src="/images/facility.png" 
                alt="Modern carbon capture facility" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Stone / Sequestration */}
      <section className="py-32 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center flex-col-reverse md:flex-row-reverse">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="md:order-2"
            >
              <span className="text-primary font-mono text-sm uppercase tracking-wider mb-4 block">02 / The Sequestration</span>
              <h2 className="font-serif text-4xl md:text-5xl font-medium mb-6">Air to Stone</h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed font-light">
                Captured CO₂ is mixed with water and injected deep underground into porous basalt rock formations. Within months, natural chemical reactions convert the gas into stable carbonate minerals. It isn't stored in a tank; it becomes part of the earth itself, safely locked away for millions of years.
              </p>
              
              <Button variant="outline" className="rounded-full px-6 h-12 border-border" data-testid="button-learn-science">
                Read the Science <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative h-[600px] rounded-2xl overflow-hidden md:order-1"
            >
              <img 
                src="/images/core-sample.png" 
                alt="Geologic core sample" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section id="impact" className="py-32 border-t border-border/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-serif text-4xl md:text-5xl font-medium mb-6">Measurable Impact</h2>
            <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
              We measure our success by one metric: tons of CO₂ permanently removed.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { label: "CO₂ Removed to Date", value: "14,500", suffix: "Tons" },
              { label: "Active Facilities", value: "3", suffix: "Global" },
              { label: "Projected Capacity 2030", value: "5M+", suffix: "Tons/Yr" }
            ].map((metric, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-card border border-border/50 text-center"
              >
                <div className="font-serif text-5xl md:text-6xl font-medium text-foreground mb-2">
                  {metric.value}
                </div>
                <div className="text-primary font-medium text-lg mb-4">{metric.suffix}</div>
                <div className="text-muted-foreground uppercase tracking-widest text-xs font-mono">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section id="partners" className="py-24 bg-card/50 border-y border-border/30">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-mono uppercase tracking-widest text-muted-foreground mb-12">
            Trusted by organizations committed to net-zero
          </p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-50 grayscale">
            {/* Minimalist text representations of partners since we don't have SVGs */}
            {["Stripe", "Shopify", "Microsoft", "Alphabet", "McKinsey"].map((partner) => (
              <span key={partner} className="font-serif text-2xl font-bold">{partner}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 z-0" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-serif text-4xl md:text-6xl font-medium mb-8">
            The future is still unwritten. <br/> Help us write it.
          </h2>
          <p className="text-xl text-muted-foreground mb-10 font-light max-w-2xl mx-auto">
            Whether you're an enterprise looking to neutralize your footprint, or an engineer ready to do the most important work of your life.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="rounded-full px-8 h-14 text-base" data-testid="button-cta-enterprise">
              Purchase Carbon Removal
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base bg-transparent border-border/50 hover:bg-card" data-testid="button-cta-careers">
              View Open Roles
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-background">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-primary" />
            <span className="font-serif text-xl font-medium tracking-tight">Carbon</span>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
            <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-foreground transition-colors">Github</a>
          </div>
          
          <div className="text-sm text-muted-foreground font-light">
            © {new Date().getFullYear()} Carbon Sequestration Inc. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}
