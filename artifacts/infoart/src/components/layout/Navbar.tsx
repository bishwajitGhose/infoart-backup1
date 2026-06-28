import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Database, LineChart, PieChart, Code, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const expertiseAreas = [
  {
    title: "Big Data Engineering",
    href: "/big-data",
    description: "Architecting scalable data pipelines and processing frameworks using Spark, Kafka, and Databricks.",
    icon: Database,
  },
  {
    title: "Quantitative Analysis",
    href: "/data-analysis",
    description: "Statistical modeling, predictive analytics, and machine learning using R and Python.",
    icon: LineChart,
  },
  {
    title: "Data Visualization",
    href: "/visualization",
    description: "Crafting intuitive, rigorous visual narratives with ggplot2 and Tableau.",
    icon: PieChart,
  },
  {
    title: "Web Development",
    href: "/web-dev",
    description: "Building fast, full-stack React applications connected to live data APIs.",
    icon: Code,
  },
];

export function Navbar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80" data-testid="link-home">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-primary"
          >
            <path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
            <circle cx="9" cy="16" r="3" />
            <path d="m11 14 4-4" />
          </svg>
          <span className="font-semibold text-lg tracking-tight">infoart</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href="/" data-testid="link-nav-home">
                  <span className={cn(navigationMenuTriggerStyle(), "cursor-pointer")}>
                    Home
                  </span>
                </Link>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <NavigationMenuTrigger data-testid="nav-trigger-expertise">Expertise</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {expertiseAreas.map((area) => (
                      <li key={area.title}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={area.href}
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            data-testid={`link-nav-${area.href.replace("/", "")}`}
                          >
                            <div className="flex items-center gap-2 text-sm font-medium leading-none">
                              <area.icon className="h-4 w-4 text-primary" />
                              {area.title}
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground mt-2">
                              {area.description}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <Link href="/blog" data-testid="link-nav-blog">
                  <span className={cn(navigationMenuTriggerStyle(), "cursor-pointer")}>
                    Insights
                  </span>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Button asChild variant="default" size="sm" className="font-medium">
            <Link href="/contact" data-testid="link-nav-contact">Let's Talk</Link>
          </Button>
        </div>

        {/* Mobile Navigation Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t bg-background px-4 py-4 space-y-4">
          <Link href="/" className="block text-sm font-medium p-2 hover:bg-accent rounded-md" onClick={() => setIsMobileMenuOpen(false)}>
            Home
          </Link>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-muted-foreground px-2 uppercase tracking-wider">Expertise</h4>
            {expertiseAreas.map((area) => (
              <Link 
                key={area.href} 
                href={area.href} 
                className="flex items-center gap-2 text-sm font-medium p-2 hover:bg-accent rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <area.icon className="h-4 w-4 text-primary" />
                {area.title}
              </Link>
            ))}
          </div>
          <Link href="/blog" className="block text-sm font-medium p-2 hover:bg-accent rounded-md" onClick={() => setIsMobileMenuOpen(false)}>
            Insights
          </Link>
          <Link href="/contact" className="block text-sm font-medium p-2 hover:bg-accent rounded-md text-primary" onClick={() => setIsMobileMenuOpen(false)}>
            Let's Talk
          </Link>
        </div>
      )}
    </header>
  );
}
