import { useParams } from "wouter";
import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";
import { getBlogPost } from "@/lib/content";
import type { Components } from "react-markdown";

const categoryColors: Record<string, { accent: string; accentBg: string; accentText: string }> = {
  Visualization: {
    accent: "from-violet-500 to-purple-500",
    accentBg: "bg-violet-50 dark:bg-violet-950/30",
    accentText: "text-violet-700 dark:text-violet-400",
  },
  "Data Engineering": {
    accent: "from-orange-400 to-amber-500",
    accentBg: "bg-orange-50 dark:bg-orange-950/30",
    accentText: "text-orange-700 dark:text-orange-400",
  },
  Analysis: {
    accent: "from-sky-500 to-cyan-500",
    accentBg: "bg-sky-50 dark:bg-sky-950/30",
    accentText: "text-sky-700 dark:text-sky-400",
  },
  "Web Dev": {
    accent: "from-emerald-500 to-teal-500",
    accentBg: "bg-emerald-50 dark:bg-emerald-950/30",
    accentText: "text-emerald-700 dark:text-emerald-400",
  },
};

const fallbackCategory = {
  accent: "from-violet-500 to-purple-500",
  accentBg: "bg-violet-50",
  accentText: "text-violet-700",
};

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mt-10 mb-4 leading-tight">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-10 mb-3 pt-8 border-t border-slate-100 dark:border-slate-800">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mt-8 mb-2">{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-base font-semibold text-slate-700 dark:text-slate-300 mt-6 mb-1">{children}</h4>
  ),
  p: ({ children }) => (
    <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-5 text-[15px]">{children}</p>
  ),
  code: ({ className, children, ...props }) => {
    const isBlock = !!className;
    if (!isBlock) {
      return (
        <code
          className="bg-slate-100 dark:bg-slate-800 text-rose-600 dark:text-rose-400 px-1.5 py-0.5 rounded text-[13px] font-mono"
          {...props}
        >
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

export default function BlogPost() {
  const { slug = "" } = useParams<{ slug: string }>();
  const post = getBlogPost(slug);

  if (!post) {
    return (
      <div className="flex min-h-screen flex-col bg-[#f8f9fb] dark:bg-slate-950">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-6">
          <div className="text-center py-24 max-w-lg">
            <p className="text-5xl mb-6">📄</p>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
              Article coming soon
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
              Place a{" "}
              <code className="bg-slate-100 dark:bg-slate-800 text-rose-600 dark:text-rose-400 px-1.5 py-0.5 rounded text-sm font-mono">
                {slug}.md
              </code>{" "}
              file in{" "}
              <code className="bg-slate-100 dark:bg-slate-800 text-rose-600 dark:text-rose-400 px-1.5 py-0.5 rounded text-sm font-mono">
                src/content/blog/
              </code>{" "}
              to publish this article.
            </p>
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-800 transition-colors">
              <ArrowLeft className="h-4 w-4" />
              Back to Insights
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const cat = categoryColors[post.category ?? ""] ?? fallbackCategory;

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f9fb] dark:bg-slate-950">
      <Navbar />

      <main className="flex-1 py-12 md:py-20">
        <div className="container max-w-3xl mx-auto px-6 md:px-10">
          {/* Breadcrumb */}
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mb-8">
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400 transition-colors font-medium">
              <ArrowLeft className="h-4 w-4" />
              Insights
            </Link>
          </motion.div>

          {/* Article header */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05 }}>
            <div className="flex flex-wrap items-center gap-2 mb-5">
              {post.category && (
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${cat.accentBg} ${cat.accentText}`}>
                  {post.category}
                </span>
              )}
              {post.date && (
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="h-3 w-3" />
                  {post.date}
                </span>
              )}
              {post.readTime && (
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="h-3 w-3" />
                  {post.readTime}
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed mb-6 font-light">
                {post.excerpt}
              </p>
            )}
            <div className={`h-1 w-20 rounded-full bg-gradient-to-r ${cat.accent} mb-10`} />
          </motion.div>

          {/* Article body */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-white dark:bg-slate-900 rounded-2xl p-8 md:p-12"
            style={{ boxShadow: "0 4px 24px -4px rgba(0,0,0,0.07), 0 1px 4px -1px rgba(0,0,0,0.04)" }}
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
              components={markdownComponents}
            >
              {post.content}
            </ReactMarkdown>
          </motion.div>

          {/* Bottom nav */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-10">
            <Link href="/blog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md hover:shadow-lg transition-all">
              <ArrowLeft className="h-4 w-4" />
              Back to Insights
            </Link>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
