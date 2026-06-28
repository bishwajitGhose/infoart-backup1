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
import { Database, LineChart, PieChart, Code, Menu, X, Cpu, BarChart2, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SiPython, SiR, SiScala } from "react-icons/si";
import { useTheme } from "@/hooks/useTheme";

const expertiseAreas = [
  {
    title: "Big Data Engineering",
    href: "/big-data",
    description: "Scalable pipelines with Spark, Kafka, and Databricks.",
    icon: Database,
    accent: "text-orange-500 bg-orange-100/70",
  },
  {
    title: "Quantitative Analysis",
    href: "/data-analysis",
    description: "Statistical modeling and machine learning in R and Python.",
    icon: LineChart,
    accent: "text-amber-600 bg-amber-100/70",
  },
  {
    title: "Data Visualization",
    href: "/visualization",
    description: "Rigorous visual narratives with ggplot2 and Tableau.",
    icon: PieChart,
    accent: "text-red-500 bg-red-100/70",
  },
  {
    title: "Web Development",
    href: "/web-dev",
    description: "Full-stack React apps connected to live data APIs.",
    icon: Code,
    accent: "text-rose-500 bg-rose-100/70",
  },
];

const tutorialLangs = [
  {
    id: "r",
    label: "R",
    desc: "Statistical computing, ggplot2, and Tidyverse",
    Icon: SiR,
    accent: "text-blue-600 bg-blue-100/70",
    featured: ["ggplot2 visualization", "Statistical modeling", "R Markdown reports"],
  },
  {
    id: "python",
    label: "Python",
    desc: "Data science, ML pipelines, and pandas",
    Icon: SiPython,
    accent: "text-indigo-600 bg-indigo-100/70",
    featured: ["pandas & NumPy", "scikit-learn ML", "statsmodels"],
  },
  {
    id: "stata",
    label: "Stata",
    desc: "Econometrics, panel data, causal inference",
    Icon: BarChart2,
    accent: "text-violet-600 bg-violet-100/70",
    featured: ["Regression & diagnostics", "Panel data (xtset)", "Causal inference"],
  },
  {
    id: "sql",
    label: "SQL",
    desc: "Relational queries, window functions, CTEs",
    Icon: Database,
    accent: "text-teal-600 bg-teal-100/70",
    featured: ["JOINs & aggregations", "Window functions", "Query optimisation"],
  },
  {
    id: "scala",
    label: "Scala",
    desc: "Functional programming and Apache Spark",
    Icon: SiScala,
    accent: "text-sky-600 bg-sky-100/70",
    featured: ["Spark DataFrame API", "Streaming pipelines", "Delta Lake"],
  },
  {
    id: "julia",
    label: "Julia",
    desc: "High-performance scientific computing",
    Icon: Cpu,
    accent: "text-cyan-600 bg-cyan-100/70",
    featured: ["DataFrames.jl", "Plots.jl", "Differential equations"],
  },
];

export function Navbar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDark, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 dark:supports-[backdrop-filter]:bg-slate-900/80">
      <div className="container flex h-16 items-center justify-between px-6 md:px-10 max-w-7xl mx-auto">

        {/* ── Creative wordmark logo ── */}
        <Link href="/" className="flex items-center gap-3 group" data-testid="link-home">
          {/* 2×2 dot-grid mark */}
          <div className="grid grid-cols-2 gap-[3px] transition-transform duration-500 group-hover:rotate-90">
            <span className="h-[6px] w-[6px] rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="h-[6px] w-[6px] rounded-full bg-violet-500" />
            <span className="h-[6px] w-[6px] rounded-full bg-violet-300" />
            <span className="h-[6px] w-[6px] rounded-full bg-violet-700" />
          </div>
          {/* Split wordmark */}
          <div className="flex items-baseline leading-none select-none">
            <span className="text-[17px] font-extralight tracking-[0.12em] text-slate-400 dark:text-slate-500 uppercase">
              info
            </span>
            <span className="text-[17px] font-black tracking-tight text-violet-600 dark:text-violet-400 uppercase">
              art
            </span>
          </div>
        </Link>

        {/* ── Desktop nav ── */}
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

              {/* Expertise mega menu — warm amber tint */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-medium" data-testid="nav-trigger-expertise">
                  Expertise
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[540px] p-6 bg-gradient-to-br from-amber-50/80 to-orange-50/60 dark:from-amber-950/30 dark:to-orange-950/20">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600/70 dark:text-amber-400/60 mb-5 px-1">
                      Disciplines
                    </p>
                    <ul className="grid grid-cols-2 gap-2">
                      {expertiseAreas.map((area) => (
                        <li key={area.title}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={area.href}
                              className="flex items-start gap-3 rounded-xl p-3.5 transition-all duration-500 hover:bg-white/70 dark:hover:bg-white/5 group/item"
                              data-testid={`link-nav-${area.href.replace("/", "")}`}
                            >
                              <div className={`h-9 w-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${area.accent}`}>
                                <area.icon className="h-4 w-4" />
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover/item:text-orange-600 dark:group-hover/item:text-orange-400 transition-colors duration-500">
                                  {area.title}
                                </div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-snug">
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

              {/* Tutorials mega menu — cool indigo/teal tint */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-medium" data-testid="nav-trigger-tutorials">
                  Tutorials
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[700px] p-6 bg-gradient-to-br from-indigo-50/80 to-violet-50/60 dark:from-indigo-950/30 dark:to-violet-950/20">
                    <div className="flex items-center justify-between mb-5 px-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-indigo-500/70 dark:text-indigo-400/60">
                        Languages
                      </p>
                      <Link href="/tutorials" className="text-xs font-semibold text-indigo-500 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors duration-500">
                        View all →
                      </Link>
                    </div>
                    <ul className="grid grid-cols-3 gap-2">
                      {tutorialLangs.map((lang) => (
                        <li key={lang.id}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={`/tutorials/${lang.id}`}
                              className="flex flex-col gap-3 rounded-xl p-4 transition-all duration-500 hover:bg-white/70 dark:hover:bg-white/5 group/lang"
                              data-testid={`link-nav-tutorial-${lang.id}`}
                            >
                              <div className="flex items-center gap-2.5">
                                <div className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 ${lang.accent}`}>
                                  <lang.Icon className="h-3.5 w-3.5" />
                                </div>
                                <div>
                                  <div className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover/lang:text-indigo-600 dark:group-hover/lang:text-indigo-400 transition-colors duration-500">
                                    {lang.label}
                                  </div>
                                  <p className="text-[10px] text-slate-400 leading-tight mt-0.5">{lang.desc}</p>
                                </div>
                              </div>
                              <ul className="space-y-1.5">
                                {lang.featured.map((f) => (
                                  <li key={f} className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                                    <span className="h-1 w-1 rounded-full bg-indigo-300 dark:bg-indigo-600 flex-shrink-0" />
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

          {/* Dark mode toggle */}
          <button
            onClick={toggle}
            data-testid="button-theme-toggle"
            aria-label="Toggle dark mode"
            className="ml-1 h-9 w-9 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-500"
          >
            {isDark
              ? <Sun className="h-4 w-4 transition-all duration-700 rotate-0" />
              : <Moon className="h-4 w-4 transition-all duration-700" />
            }
          </button>

          {/* CTA button — fully rounded */}
          <Button
            asChild
            size="sm"
            className="ml-1 font-semibold rounded-full px-5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 transition-all duration-700 shadow-sm shadow-violet-200 dark:shadow-violet-900"
          >
            <Link href="/contact" data-testid="link-nav-contact">Let's Talk</Link>
          </Button>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle dark mode"
            className="h-9 w-9 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-500"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-5 space-y-5">
          <Link href="/" className="block text-sm font-medium p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
            Home
          </Link>
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-amber-600/70 px-2 uppercase tracking-widest mb-2">Expertise</p>
            {expertiseAreas.map((area) => (
              <Link key={area.href} href={area.href} className="flex items-center gap-2 text-sm font-medium p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                <area.icon className="h-4 w-4 text-slate-400" />
                {area.title}
              </Link>
            ))}
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-indigo-500/70 px-2 uppercase tracking-widest mb-2">Tutorials</p>
            {tutorialLangs.map((lang) => (
              <Link key={lang.id} href={`/tutorials/${lang.id}`} className="flex items-center gap-2 text-sm font-medium p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                <lang.Icon className="h-4 w-4 text-slate-400" />
                {lang.label}
              </Link>
            ))}
          </div>
          <Link href="/blog" className="block text-sm font-medium p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Insights</Link>
          <Link href="/contact" className="block text-sm font-medium p-2 bg-violet-50 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 rounded-full text-center font-semibold transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Let's Talk</Link>
        </div>
      )}
    </header>
  );
}
