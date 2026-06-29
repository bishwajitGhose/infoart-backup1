import { useState, useEffect, useMemo } from "react";
import { useParams } from "wouter";
import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, AlignLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";
import { getTutorial } from "@/lib/content";
import { extractHeadings, getTextContent, slugify } from "@/lib/markdownUtils";
import { SiPython, SiR, SiScala } from "react-icons/si";
import { Database, BarChart2, Cpu } from "lucide-react";
import type { Components } from "react-markdown";
import type React from "react";

const levelColors: Record<string, string> = {
  Beginner: "bg-emerald-50 text-emerald-700",
  Intermediate: "bg-amber-50 text-amber-700",
  Advanced: "bg-rose-50 text-rose-700",
};

const langMetaMap: Record<string, {
  label: string;
  gradient: string;
  bg: string;
  textAccent: string;
  activeClass: string;
  Icon: React.ElementType;
}> = {
  r: {
    label: "R",
    gradient: "from-blue-600 to-indigo-600",
    bg: "bg-blue-50",
    textAccent: "text-blue-700",
    activeClass: "text-blue-700 border-blue-400",
    Icon: SiR,
  },
  python: {
    label: "Python",
    gradient: "from-yellow-500 to-amber-500",
    bg: "bg-yellow-50",
    textAccent: "text-yellow-700",
    activeClass: "text-yellow-700 border-yellow-400",
    Icon: SiPython,
  },
  stata: {
    label: "Stata",
    gradient: "from-red-500 to-rose-600",
    bg: "bg-red-50",
    textAccent: "text-red-700",
    activeClass: "text-red-700 border-red-400",
    Icon: BarChart2,
  },
  sql: {
    label: "SQL",
    gradient: "from-sky-500 to-cyan-500",
    bg: "bg-sky-50",
    textAccent: "text-sky-700",
    activeClass: "text-sky-700 border-sky-400",
    Icon: Database,
  },
  scala: {
    label: "Scala",
    gradient: "from-orange-500 to-red-500",
    bg: "bg-orange-50",
    textAccent: "text-orange-700",
    activeClass: "text-orange-700 border-orange-400",
    Icon: SiScala,
  },
  julia: {
    label: "Julia",
    gradient: "from-purple-600 to-violet-600",
    bg: "bg-purple-50",
    textAccent: "text-purple-700",
    activeClass: "text-purple-700 border-purple-400",
    Icon: Cpu,
  },
};

function makeComponents(meta: typeof langMetaMap[string]): Components {
  return {
    h1: ({ children }) => (
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mt-10 mb-4 leading-tight">{children}</h1>
    ),
    h2: ({ children }) => {
      const id = slugify(getTextContent(children));
      return (
        <h2 id={id} className="scroll-mt-24 text-2xl font-bold text-slate-800 dark:text-slate-100 mt-10 mb-3 pt-8 border-t border-slate-100 dark:border-slate-800">
          {children}
        </h2>
      );
    },
    h3: ({ children }) => {
      const id = slugify(getTextContent(children));
      return (
        <h3 id={id} className="scroll-mt-24 text-xl font-semibold text-slate-800 dark:text-slate-200 mt-8 mb-2">
          {children}
        </h3>
      );
    },
    h4: ({ children }) => (
      <h4 className="text-base font-semibold text-slate-700 dark:text-slate-300 mt-6 mb-1">{children}</h4>
    ),
    p: ({ children }) => (
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-5 text-[15px]">{children}</p>
    ),
    code: ({ className, children, ...props }) => {
      if (!className) {
        return (
          <code className="bg-slate-100 dark:bg-slate-800 text-rose-600 dark:text-rose-400 px-1.5 py-0.5 rounded text-[13px] font-mono" {...props}>
            {children}
          </code>
        );
      }
      return <code className={className} {...props}>{children}</code>;
    },
    pre: ({ children }) => (
      <pre className="rounded-xl overflow-x-auto my-6 text-sm leading-relaxed border border-slate-200 dark:border-slate-700">
        {children}
      </pre>
    ),
    ul: ({ children }) => (
      <ul className="list-disc list-outside pl-5 text-slate-600 dark:text-slate-400 mb-5 space-y-1.5 text-[15px]">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-outside pl-5 text-slate-600 dark:text-slate-400 mb-5 space-y-1.5 text-[15px]">{children}</ol>
    ),
    li: ({ children }) => <li className="leading-relaxed">{children}</li>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-violet-300 pl-5 my-6 text-slate-500 dark:text-slate-400 italic bg-violet-50/40 dark:bg-violet-950/20 py-3 rounded-r-lg">
        {children}
      </blockquote>
    ),
    table: ({ children }) => (
      <div className="overflow-x-auto my-6 rounded-xl border border-slate-200 dark:border-slate-700">
        <table className="w-full text-sm border-collapse">{children}</table>
      </div>
    ),
    th: ({ children }) => (
      <th className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-left px-4 py-2.5 border-b border-slate-200 dark:border-slate-700">{children}</th>
    ),
    td: ({ children }) => (
      <td className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400">{children}</td>
    ),
    a: ({ href, children }) => (
      <a href={href} className="text-violet-600 dark:text-violet-400 hover:text-violet-800 dark:hover:text-violet-300 underline underline-offset-2 transition-colors" target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
    strong: ({ children }) => <strong className="font-semibold text-slate-800 dark:text-slate-200">{children}</strong>,
    hr: () => <hr className="my-10 border-slate-200 dark:border-slate-700" />,
  };
}

export default function TutorialArticle() {
  const { lang = "r", slug = "" } = useParams<{ lang: string; slug: string }>();
  const article = getTutorial(lang, slug);
  const meta = langMetaMap[lang] ?? langMetaMap.r;
  const [activeId, setActiveId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const headings = useMemo(
    () => (article ? extractHeadings(article.content) : []),
    [article]
  );

  const markdownComponents = useMemo(() => makeComponents(meta), [meta]);

  useEffect(() => {
    if (headings.length === 0) return;
    const handleScroll = () => {
      let current = headings[0].id;
      for (const { id } of headings) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 110) current = id;
      }
      setActiveId(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headings]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  if (!article) {
    return (
      <div className="flex min-h-screen flex-col bg-[#f8f9fb] dark:bg-slate-950">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-6">
          <div className="text-center py-24 max-w-lg">
            <p className="text-5xl mb-6">📝</p>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Article coming soon</h1>
            <p className="text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
              Place a{" "}
              <code className="bg-slate-100 dark:bg-slate-800 text-rose-600 dark:text-rose-400 px-1.5 py-0.5 rounded text-sm font-mono">{slug}.md</code>{" "}
              file in{" "}
              <code className="bg-slate-100 dark:bg-slate-800 text-rose-600 dark:text-rose-400 px-1.5 py-0.5 rounded text-sm font-mono">src/content/tutorials/{lang}/</code>{" "}
              to publish this tutorial.
            </p>
            <Link href={`/tutorials/${lang}`} className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-800 transition-colors">
              <ArrowLeft className="h-4 w-4" /> Back to {meta.label} Tutorials
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const TocList = () => (
    <ul className="space-y-0.5">
      {headings.map(({ id, text, level }) => {
        const isActive = activeId === id;
        return (
          <li key={id} className={level === 3 ? "pl-3" : ""}>
            <button
              onClick={() => scrollTo(id)}
              className={`w-full text-left text-xs leading-snug py-1.5 px-2 rounded-lg transition-all duration-200 border-l-2 ${
                isActive
                  ? `font-semibold border-current ${meta.activeClass} bg-opacity-5`
                  : "text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 border-transparent hover:border-slate-300"
              }`}
            >
              {text}
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f9fb] dark:bg-slate-950">
      <Navbar />

      <main className="flex-1 py-12 md:py-20">
        <div className="container max-w-6xl mx-auto px-6 md:px-10">
          {/* Breadcrumb */}
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mb-8">
            <Link href={`/tutorials/${lang}`} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400 transition-colors font-medium">
              <ArrowLeft className="h-4 w-4" /> {meta.label} Tutorials
            </Link>
          </motion.div>

          {/* Article header */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05 }} className="mb-10">
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${meta.bg} ${meta.textAccent}`}>
                <meta.Icon className="h-3 w-3" /> {meta.label}
              </span>
              {article.level && (
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${levelColors[article.level] ?? "bg-slate-100 text-slate-600"}`}>
                  {article.level}
                </span>
              )}
              {article.duration && (
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="h-3 w-3" /> {article.duration}
                </span>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">{article.title}</h1>
            <div className={`h-1 w-20 rounded-full bg-gradient-to-r ${meta.gradient}`} />
          </motion.div>

          {/* Mobile TOC toggle */}
          {headings.length >= 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="lg:hidden mb-6">
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 shadow-sm w-full justify-between"
              >
                <span className="flex items-center gap-2">
                  <AlignLeft className="h-4 w-4" />
                  Contents ({headings.length} sections)
                </span>
                <span className="text-slate-400 text-xs">{mobileOpen ? "▲" : "▼"}</span>
              </button>
              {mobileOpen && (
                <div className="mt-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm p-3">
                  <TocList />
                </div>
              )}
            </motion.div>
          )}

          {/* Body */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex gap-10 items-start"
          >
            {/* Desktop TOC */}
            {headings.length >= 2 && (
              <aside className="hidden lg:block w-52 flex-shrink-0">
                <div className="sticky top-24">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3 px-2">
                    Contents
                  </p>
                  <TocList />
                </div>
              </aside>
            )}

            {/* Article content */}
            <div
              className="min-w-0 flex-1 bg-white dark:bg-slate-900 rounded-2xl p-8 md:p-12"
              style={{ boxShadow: "0 4px 24px -4px rgba(0,0,0,0.07), 0 1px 4px -1px rgba(0,0,0,0.04)" }}
            >
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                components={markdownComponents}
              >
                {article.content}
              </ReactMarkdown>
            </div>
          </motion.div>

          {/* Bottom nav */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-10 flex items-center gap-4">
            <Link
              href={`/tutorials/${lang}`}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r ${meta.gradient} text-white shadow-md hover:shadow-lg transition-all`}
            >
              <ArrowLeft className="h-4 w-4" /> More {meta.label} Tutorials
            </Link>
            <Link href="/tutorials" className="text-sm text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors font-medium">
              All languages
            </Link>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
