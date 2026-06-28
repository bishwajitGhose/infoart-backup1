import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t bg-card text-card-foreground mt-20">
      <div className="container max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                <path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                <circle cx="9" cy="16" r="3" />
                <path d="m11 14 4-4" />
              </svg>
              <span className="font-semibold text-lg tracking-tight">infoart</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-md">
              Data engineered for clarity. Statistical rigor meets visual intelligence. 
              Built by Jon Neo, operating at the intersection of architecture, analysis, and interface.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-sm">Expertise</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/big-data" className="hover:text-primary transition-colors">Big Data Engineering</Link></li>
              <li><Link href="/data-analysis" className="hover:text-primary transition-colors">Quantitative Analysis</Link></li>
              <li><Link href="/visualization" className="hover:text-primary transition-colors">Data Visualization</Link></li>
              <li><Link href="/web-dev" className="hover:text-primary transition-colors">Web Development</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm">Connect</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">GitHub</a></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Insights</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Jon Neo (infoart.ca). All rights reserved.</p>
          <div className="flex gap-4">
            <span className="cursor-not-allowed">Privacy Policy</span>
            <span className="cursor-not-allowed">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
