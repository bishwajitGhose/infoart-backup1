import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Database, LineChart, Layout, Code } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-background pt-24 pb-32 md:pt-32 md:pb-40 border-b">
          <div className="absolute inset-0 z-0 opacity-40">
            <img 
              src="/images/hero-bg.png" 
              alt="Abstract minimal data visualization" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
          </div>
          
          <div className="container relative z-10 max-w-7xl mx-auto px-4 md:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
                Raw data into <span className="text-primary">composed clarity.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
                I am Jon Neo. I architect robust data pipelines, build rigorous statistical models, and design elegant visual interfaces that make complex information immediately actionable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="h-12 px-8 font-medium">
                  <Link href="/contact" data-testid="btn-hero-contact">
                    Discuss a Project <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 px-8 font-medium">
                  <Link href="/visualization" data-testid="btn-hero-work">View Data Viz</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Pillars Section */}
        <section className="py-24 bg-secondary/30">
          <div className="container max-w-7xl mx-auto px-4 md:px-8">
            <div className="mb-16">
              <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Core Competencies</h2>
              <h3 className="text-3xl font-bold text-foreground">The Infoart Architecture</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "Big Data Engineering",
                  desc: "Scalable pipelines handling millions of rows using Spark, Airflow, and Databricks.",
                  icon: Database,
                  link: "/big-data"
                },
                {
                  title: "Quantitative Analysis",
                  desc: "Statistical rigor, machine learning, and predictive modeling in R and Python.",
                  icon: LineChart,
                  link: "/data-analysis"
                },
                {
                  title: "Data Visualization",
                  desc: "Executive-ready dashboards and precise charting via ggplot2 and Tableau.",
                  icon: Layout,
                  link: "/visualization"
                },
                {
                  title: "Web Development",
                  desc: "Full-stack React applications that bring data pipelines to the browser.",
                  icon: Code,
                  link: "/web-dev"
                }
              ].map((pillar) => (
                <div key={pillar.title} className="group relative bg-card rounded-xl border p-6 hover:shadow-md transition-all">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                    <pillar.icon className="h-6 w-6" />
                  </div>
                  <h4 className="text-lg font-semibold mb-3">{pillar.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{pillar.desc}</p>
                  <Link href={pillar.link} className="inline-flex items-center text-sm font-medium text-primary hover:underline" data-testid={`link-home-pillar-${pillar.title.toLowerCase().replace(/\s+/g, "-")}`}>
                    Explore <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-24 border-t">
          <div className="container max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Design is not just what it looks like. It is how it operates.</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  In a sea of noisy dashboards and fragile data pipelines, clarity is a competitive advantage. I believe that data science is incomplete without design, and design is meaningless without solid data architecture.
                </p>
                <p>
                  My approach bridges the gap between raw compute power and executive decision-making. By applying mathematical rigor to the backend and visual restraint to the frontend, I build systems that don't just calculate—they communicate.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-secondary rounded-full absolute -top-12 -right-12 z-0 opacity-50 blur-3xl"></div>
              <div className="bg-card border rounded-2xl p-8 relative z-10 shadow-sm">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                    <div>
                      <h4 className="font-semibold">Authoritative Data</h4>
                      <p className="text-sm text-muted-foreground">Clean, audited, and strictly modeled before it ever hits a visual interface.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                    <div>
                      <h4 className="font-semibold">Subtractive Design</h4>
                      <p className="text-sm text-muted-foreground">Removing chart junk, heavy borders, and unnecessary colors to let the narrative breathe.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                    <div>
                      <h4 className="font-semibold">Performant Delivery</h4>
                      <p className="text-sm text-muted-foreground">Modern web architecture ensuring insights load instantly, exactly when needed.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
