import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Code2, Server, Database, Braces } from "lucide-react";

export default function WebDev() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="bg-secondary/30 pt-24 pb-16 md:pt-32 md:pb-24 border-b">
          <div className="container max-w-7xl mx-auto px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">Web Development</h1>
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
              Bridging the gap between heavy backend data infrastructure and polished, interactive front-end user experiences using modern React and TypeScript.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-2xl overflow-hidden shadow-md aspect-video md:aspect-square">
               <img src="/images/web-dev.png" alt="Web development visualization" className="w-full h-full object-cover" />
            </div>

            <div className="space-y-10">
              <div className="flex gap-4">
                <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary"><Code2 className="w-5 h-5" /></div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Modern Front-End</h3>
                  <p className="text-muted-foreground">Building highly responsive, accessible, and performant interfaces using React, Next.js, and TypeScript. Expertise in state management and complex UI architectures.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary"><Server className="w-5 h-5" /></div>
                <div>
                  <h3 className="text-xl font-bold mb-2">API Design & Integration</h3>
                  <p className="text-muted-foreground">Connecting front-ends to scalable backend services via REST and GraphQL. Architecting robust middleware layers in Node.js and Python (FastAPI/Django).</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary"><Database className="w-5 h-5" /></div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Data-Intensive UIs</h3>
                  <p className="text-muted-foreground">Specializing in applications that need to display and manipulate large datasets in the browser without dropping frames. Custom data grid and charting implementations.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary"><Braces className="w-5 h-5" /></div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Type Safety & Tooling</h3>
                  <p className="text-muted-foreground">Strict TypeScript configurations, automated testing, CI/CD pipelines, and rigorous code formatting to ensure long-term maintainability.</p>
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
