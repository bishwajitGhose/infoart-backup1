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
import { Database, LineChart, PieChart, Code, Menu, X, BookOpen, Cpu, BarChart2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SiPython, SiR, SiScala } from "react-icons/si";

const expertiseAreas = [
  {
    title: "Big Data Engineering",
    href: "/big-data",
    description: "Scalable pipelines with Spark, Kafka, and Databricks.",
    icon: Database,
    accent: "text-orange-500 bg-orange-50",
  },
  {
    title: "Quantitative Analysis",
    href: "/data-analysis",
    description: "Statistical modeling and machine learning in R and Python.",
    icon: LineChart,
    accent: "text-violet-500 bg-violet-50",
  },
  {
    title: "Data Visualization",
    href: "/visualization",
    description: "Rigorous visual narratives with ggplot2 and Tableau.",
    icon: PieChart,
    accent: "text-sky-500 bg-sky-50",
  },
  {
    title: "Web Development",
    href: "/web-dev",
    description: "Full-stack React apps connected to live data APIs.",
    icon: Code,
    accent: "text-emerald-500 bg-emerald-50",
  },
];

const tutorialLangs = [
  {
    id: "r",
    label: "R",
    desc: "Statistical computing, ggplot2, and Tidyverse",
    Icon: SiR,
    accent: "text-blue-600 bg-blue-50",
    featured: ["ggplot2 visualization", "Statistical modeling", "R Markdown reports"],
  },
  {
    id: "python",
    label: "Python",
    desc: "Data science, ML pipelines, and pandas",
    Icon: SiPython,
    accent: "text-yellow-600 bg-yellow-50",
    featured: ["pandas & NumPy", "scikit-learn ML", "statsmodels"],
  },
  {
    id: "stata",
    label: "Stata",
    desc: "Econometrics, panel data, causal inference",
    Icon: BarChart2,
    accent: "text-red-600 bg-red-50",
    featured: ["Regression & diagnostics", "Panel data (xtset)", "Causal inference"],
  },
  {
    id: "sql",
    label: "SQL",
    desc: "Relational queries, window functions, CTEs",
    Icon: Database,
    accent: "text-sky-600 bg-sky-50",
    featured: ["JOINs & aggregations", "Window functions", "Query optimisation"],
  },
  {
    id: "scala",
    label: "Scala",
    desc: "Functional programming and Apache Spark",
    Icon: SiScala,
    accent: "text-orange-600 bg-orange-50",
    featured: ["Spark DataFrame API", "Streaming pipelines", "Delta Lake"],
  },
  {
    id: "julia",
    label: "Julia",
    desc: "High-performance scientific computing",
    Icon: Cpu,
    accent: "text-purple-600 bg-purple-50",
    featured: ["DataFrames.jl", "Plots.jl", "Differential equations"],
  },
];

export function Navbar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container flex h-16 items-center justify-between px-6 md:px-10 max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80" data-testid="link-home">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-violet-600">
            <path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
            <circle cx="9" cy="16" r="3" />
            <path d="m11 14 4-4" />
          </svg>
          <span className="font-bold text-lg tracking-tight text-slate-900">infoart</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          <NavigationMenu>
            <NavigationMenuList>

              <NavigationMenuItem>
                <Link href="/" data-testid="link-nav-home">
                  <span className={cn(navigationMenuTriggerStyle(), "cursor-pointer text-sm font-medium")}>
                    Home
                  </span>
                </Link>
              </NavigationMenuItem>

              {/* Expertise mega menu */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-medium" data-testid="nav-trigger-expertise">
                  Expertise
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[520px] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4 px-1">
                      Disciplines
                    </p>
                    <ul className="grid grid-cols-2 gap-2">
                      {expertiseAreas.map((area) => (
                        <li key={area.title}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={area.href}
                              className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50 group"
                              data-testid={`link-nav-${area.href.replace("/", "")}`}
                            >
                              <div className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${area.accent}`}>
                                <area.icon className="h-4 w-4" />
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-slate-900 group-hover:text-violet-600 transition-colors">
                                  {area.title}
                                </div>
                                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                                  {area.description}
                                </p>
                              </div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Tutorials mega menu */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-medium" data-testid="nav-trigger-tutorials">
                  Tutorials
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[680px] p-5">
                    <div className="flex items-center justify-between mb-4 px-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Languages
                      </p>
                      <Link href="/tutorials" className="text-xs font-medium text-violet-600 hover:text-violet-800 transition-colors">
                        View all tutorials →
                      </Link>
                    </div>
                    <ul className="grid grid-cols-3 gap-2">
                      {tutorialLangs.map((lang) => (
                        <li key={lang.id}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={`/tutorials/${lang.id}`}
                              className="flex flex-col gap-3 rounded-xl p-4 transition-all hover:bg-slate-50 group"
                              data-testid={`link-nav-tutorial-${lang.id}`}
                            >
                              <div className="flex items-center gap-2.5">
                                <div className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 ${lang.accent}`}>
                                  <lang.Icon className="h-4 w-4" />
                                </div>
                                <div>
                                  <div className="text-sm font-bold text-slate-900 group-hover:text-violet-600 transition-colors">
                                    {lang.label}
                                  </div>
                                  <p className="text-[11px] text-slate-400 leading-none mt-0.5">{lang.desc}</p>
                                </div>
                              </div>
                              <ul className="space-y-1">
                                {lang.featured.map((f) => (
                                  <li key={f} className="flex items-center gap-1.5 text-xs text-slate-500">
                                    <span className="h-1 w-1 rounded-full bg-slate-300 flex-shrink-0" />
                                    {f}
                                  </li>
                                ))}
                              </ul>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/blog" data-testid="link-nav-blog">
                  <span className={cn(navigationMenuTriggerStyle(), "cursor-pointer text-sm font-medium")}>
                    Insights
                  </span>
                </Link>
              </NavigationMenuItem>

            </NavigationMenuList>
          </NavigationMenu>

          <Button asChild size="sm" className="ml-2 font-semibold rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 transition-all duration-500 shadow-sm shadow-violet-200">
            <Link href="/contact" data-testid="link-nav-contact">Let's Talk</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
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
        <div className="md:hidden border-t bg-white px-6 py-5 space-y-5">
          <Link href="/" className="block text-sm font-medium p-2 hover:bg-slate-50 rounded-lg" onClick={() => setIsMobileMenuOpen(false)}>
            Home
          </Link>
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-400 px-2 uppercase tracking-wider mb-2">Expertise</p>
            {expertiseAreas.map((area) => (
              <Link key={area.href} href={area.href} className="flex items-center gap-2 text-sm font-medium p-2 hover:bg-slate-50 rounded-lg" onClick={() => setIsMobileMenuOpen(false)}>
                <area.icon className="h-4 w-4 text-slate-400" />
                {area.title}
              </Link>
            ))}
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-400 px-2 uppercase tracking-wider mb-2">Tutorials</p>
            {tutorialLangs.map((lang) => (
              <Link key={lang.id} href={`/tutorials/${lang.id}`} className="flex items-center gap-2 text-sm font-medium p-2 hover:bg-slate-50 rounded-lg" onClick={() => setIsMobileMenuOpen(false)}>
                <lang.Icon className="h-4 w-4 text-slate-400" />
                {lang.label}
              </Link>
            ))}
          </div>
          <Link href="/blog" className="block text-sm font-medium p-2 hover:bg-slate-50 rounded-lg" onClick={() => setIsMobileMenuOpen(false)}>Insights</Link>
          <Link href="/contact" className="block text-sm font-medium p-2 bg-violet-50 text-violet-700 rounded-lg" onClick={() => setIsMobileMenuOpen(false)}>Let's Talk</Link>
        </div>
      )}
    </header>
  );
}
