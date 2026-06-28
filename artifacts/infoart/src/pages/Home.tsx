import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight, Database, LineChart, Layout, Code,
  BarChart2, GitBranch, Layers, Cpu, Globe
} from "lucide-react";
import {
  SiPython, SiR, SiApachespark, SiApacheairflow,
  SiDatabricks, SiReact, SiTypescript, SiPostgresql, SiDocker
} from "react-icons/si";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }
  })
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i: number = 0) => ({
    opacity: 1,
    transition: { duration: 1.0, delay: i * 0.1, ease: "easeOut" }
  })
};

function RevealSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const toolStacks = [
  {
    category: "Statistical Analysis",
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
    dot: "bg-violet-500",
    tools: [
      { name: "R / RStudio", Icon: SiR, desc: "Advanced statistical computing, tidyverse, modelling" },
      { name: "Stata", Icon: BarChart2, desc: "Econometrics, panel data, causal inference" },
      { name: "Python", Icon: SiPython, desc: "NumPy, pandas, scikit-learn, statsmodels" },
    ]
  },
  {
    category: "Data Visualization",
    color: "from-sky-500 to-cyan-500",
    bg: "bg-sky-50",
    border: "border-sky-100",
    dot: "bg-sky-500",
    tools: [
      { name: "Tableau", Icon: BarChart2, desc: "Interactive dashboards, stories, published views" },
      { name: "ggplot2", Icon: LineChart, desc: "Grammar of graphics, publication-ready charts" },
      { name: "Recharts / D3", Icon: BarChart2, desc: "Web-native interactive data visualizations" },
    ]
  },
  {
    category: "Big Data & Engineering",
    color: "from-orange-400 to-amber-500",
    bg: "bg-orange-50",
    border: "border-orange-100",
    dot: "bg-orange-400",
    tools: [
      { name: "Apache Spark", Icon: SiApachespark, desc: "Distributed processing, PySpark, Spark SQL" },
      { name: "Airflow", Icon: SiApacheairflow, desc: "DAG orchestration, pipeline scheduling" },
      { name: "Databricks", Icon: SiDatabricks, desc: "Lakehouse architecture, Delta Lake" },
    ]
  },
  {
    category: "Web Development",
    color: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    dot: "bg-emerald-500",
    tools: [
      { name: "React / TypeScript", Icon: SiReact, desc: "Component-driven UIs, hooks, TanStack Query" },
      { name: "PostgreSQL", Icon: SiPostgresql, desc: "Relational schema design, analytical queries" },
      { name: "Docker", Icon: SiDocker, desc: "Containerisation, reproducible environments" },
    ]
  }
];

const techBadges = [
  { label: "Python", Icon: SiPython, color: "text-yellow-600 bg-yellow-50 border-yellow-200" },
  { label: "R", Icon: SiR, color: "text-blue-700 bg-blue-50 border-blue-200" },
  { label: "RStudio", Icon: SiR, color: "text-indigo-700 bg-indigo-50 border-indigo-200" },
  { label: "Stata", Icon: BarChart2, color: "text-red-600 bg-red-50 border-red-200" },
  { label: "Tableau", Icon: BarChart2, color: "text-teal-700 bg-teal-50 border-teal-200" },
  { label: "Spark", Icon: SiApachespark, color: "text-orange-600 bg-orange-50 border-orange-200" },
  { label: "Airflow", Icon: SiApacheairflow, color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
  { label: "Databricks", Icon: SiDatabricks, color: "text-red-700 bg-red-50 border-red-200" },
  { label: "React", Icon: SiReact, color: "text-cyan-600 bg-cyan-50 border-cyan-200" },
  { label: "TypeScript", Icon: SiTypescript, color: "text-blue-600 bg-blue-50 border-blue-200" },
  { label: "PostgreSQL", Icon: SiPostgresql, color: "text-sky-700 bg-sky-50 border-sky-200" },
  { label: "Docker", Icon: SiDocker, color: "text-blue-600 bg-blue-50 border-blue-200" },
];

const pillars = [
  {
    title: "Big Data Engineering",
    desc: "Scalable pipelines handling millions of rows with Spark, Airflow, and Databricks across cloud platforms.",
    Icon: Database,
    link: "/big-data",
    gradient: "from-orange-400/10 to-amber-300/10",
    iconColor: "text-orange-500",
    iconBg: "bg-orange-50",
    border: "hover:border-orange-200",
  },
  {
    title: "Quantitative Analysis",
    desc: "Statistical rigor, causal inference, and predictive modelling using R, Stata, and Python.",
    Icon: LineChart,
    link: "/data-analysis",
    gradient: "from-violet-400/10 to-purple-300/10",
    iconColor: "text-violet-600",
    iconBg: "bg-violet-50",
    border: "hover:border-violet-200",
  },
  {
    title: "Data Visualization",
    desc: "Executive-ready dashboards and precision charts crafted with ggplot2 and Tableau.",
    Icon: Layout,
    link: "/visualization",
    gradient: "from-sky-400/10 to-cyan-300/10",
    iconColor: "text-sky-600",
    iconBg: "bg-sky-50",
    border: "hover:border-sky-200",
  },
  {
    title: "Web Development",
    desc: "Full-stack React applications that surface data pipelines directly in the browser.",
    Icon: Code,
    link: "/web-dev",
    gradient: "from-emerald-400/10 to-teal-300/10",
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
    border: "hover:border-emerald-200",
  }
];

const stats = [
  { value: "10+", label: "Years of experience" },
  { value: "50+", label: "Projects delivered" },
  { value: "1B+", label: "Rows processed" },
  { value: "30+", label: "Tools mastered" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fafafa]">
      <Navbar />

      <main className="flex-1">

        {/* ── Hero ── */}
        <section className="relative overflow-hidden pt-28 pb-36 md:pt-36 md:pb-48">
          {/* Background gradient blobs */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-32 -right-32 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-violet-200/40 to-indigo-200/30 blur-3xl" />
            <div className="absolute top-1/2 -left-40 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-sky-200/30 to-cyan-100/20 blur-3xl" />
            <div className="absolute -bottom-24 right-1/4 h-[300px] w-[300px] rounded-full bg-gradient-to-br from-emerald-200/25 to-teal-100/20 blur-3xl" />
          </div>

          <div className="relative container max-w-7xl mx-auto px-6 md:px-10">
            <motion.div
              initial="hidden"
              animate="visible"
              className="max-w-4xl"
            >
              <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-sm font-medium text-violet-700 mb-8">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-pulse" />
                Big Data · Quantitative Analysis · Data Viz · Web Dev
              </motion.div>

              <motion.h1
                variants={fadeUp}
                custom={1}
                className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-7"
              >
                Raw data into
                <br />
                <span className="bg-gradient-to-r from-violet-600 via-indigo-500 to-sky-500 bg-clip-text text-transparent">
                  composed clarity.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                custom={2}
                className="text-xl md:text-2xl text-slate-500 mb-10 leading-relaxed max-w-2xl font-light"
              >
                I am <span className="font-semibold text-slate-700">Jon Neo</span> — I architect robust data pipelines,
                build rigorous statistical models in R and Python, and design visual interfaces that make complex
                information immediately actionable.
              </motion.p>

              <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="h-13 px-9 text-base font-medium rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 transition-all duration-500 shadow-lg shadow-violet-200">
                  <Link href="/contact" data-testid="btn-hero-contact">
                    Discuss a Project <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-13 px-9 text-base font-medium rounded-xl border-slate-200 hover:border-violet-300 hover:bg-violet-50 transition-all duration-500">
                  <Link href="/visualization" data-testid="btn-hero-viz">View Data Viz</Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── Stats Strip ── */}
        <RevealSection>
          <section className="border-y border-slate-100 bg-white py-12">
            <div className="container max-w-7xl mx-auto px-6 md:px-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
                {stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    variants={fadeUp}
                    custom={i}
                    className="text-center"
                    data-testid={`stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div className="text-4xl md:text-5xl font-bold text-slate-900 mb-1">{s.value}</div>
                    <div className="text-sm text-slate-400 font-medium">{s.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </RevealSection>

        {/* ── Tech Badges Strip ── */}
        <RevealSection>
          <section className="py-16 bg-[#fafafa]">
            <div className="container max-w-7xl mx-auto px-6 md:px-10">
              <motion.p variants={fadeIn} custom={0} className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-8 text-center">
                Tools &amp; Technologies
              </motion.p>
              <motion.div
                variants={fadeIn}
                custom={1}
                className="flex flex-wrap gap-3 justify-center"
              >
                {techBadges.map((t, i) => (
                  <motion.span
                    key={t.label}
                    variants={fadeUp}
                    custom={i * 0.5}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-500 hover:scale-105 ${t.color}`}
                    data-testid={`badge-tool-${t.label.toLowerCase()}`}
                  >
                    <t.Icon className="h-4 w-4" />
                    {t.label}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </section>
        </RevealSection>

        {/* ── Core Competencies ── */}
        <RevealSection>
          <section className="py-24 bg-white border-t border-slate-100">
            <div className="container max-w-7xl mx-auto px-6 md:px-10">
              <motion.div variants={fadeUp} custom={0} className="mb-14">
                <p className="text-xs font-semibold uppercase tracking-widest text-violet-500 mb-3">What I do</p>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Four disciplines, one workflow.</h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {pillars.map((p, i) => (
                  <motion.div
                    key={p.title}
                    variants={fadeUp}
                    custom={i}
                    className={`group relative bg-white rounded-2xl border border-slate-100 p-7 overflow-hidden transition-all duration-700 hover:shadow-xl hover:-translate-y-1 ${p.border}`}
                    data-testid={`card-pillar-${p.title.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-700 ${p.gradient}`} />
                    <div className="relative z-10">
                      <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 ${p.iconBg}`}>
                        <p.Icon className={`h-6 w-6 ${p.iconColor}`} />
                      </div>
                      <h3 className="text-base font-semibold text-slate-900 mb-3">{p.title}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed mb-6">{p.desc}</p>
                      <Link
                        href={p.link}
                        className={`inline-flex items-center text-sm font-semibold transition-all duration-300 ${p.iconColor} hover:gap-2`}
                        data-testid={`link-pillar-${p.title.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        Explore <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </RevealSection>

        {/* ── Tool Stack Deep Dive ── */}
        <RevealSection>
          <section className="py-28 bg-slate-950">
            <div className="container max-w-7xl mx-auto px-6 md:px-10">
              <motion.div variants={fadeUp} custom={0} className="mb-16 max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">The Toolkit</p>
                <h2 className="text-3xl md:text-4xl font-bold text-white leading-snug">
                  Precision tools for every layer of the data stack.
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {toolStacks.map((stack, si) => (
                  <motion.div
                    key={stack.category}
                    variants={fadeUp}
                    custom={si}
                    className="rounded-2xl border border-slate-800 bg-slate-900 p-8 transition-all duration-700 hover:border-slate-700 hover:bg-slate-800/80"
                    data-testid={`card-stack-${stack.category.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div className="flex items-center gap-3 mb-7">
                      <div className={`h-2 w-2 rounded-full ${stack.dot}`} />
                      <h3 className={`text-sm font-bold uppercase tracking-wider bg-gradient-to-r ${stack.color} bg-clip-text text-transparent`}>
                        {stack.category}
                      </h3>
                    </div>
                    <div className="space-y-5">
                      {stack.tools.map((tool) => (
                        <div key={tool.name} className="flex items-start gap-4">
                          <div className={`h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${stack.bg} ${stack.border} border`}>
                            <tool.Icon className={`h-4 w-4 bg-gradient-to-r ${stack.color} bg-clip-text`} style={{ color: "currentColor" }} />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-white mb-0.5">{tool.name}</div>
                            <div className="text-sm text-slate-400 leading-relaxed">{tool.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </RevealSection>

        {/* ── Philosophy ── */}
        <RevealSection>
          <section className="py-28 bg-[#fafafa] border-t border-slate-100">
            <div className="container max-w-7xl mx-auto px-6 md:px-10">
              <div className="grid md:grid-cols-2 gap-20 items-center">

                <motion.div variants={fadeUp} custom={0}>
                  <p className="text-xs font-semibold uppercase tracking-widest text-violet-500 mb-4">Approach</p>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-7 leading-snug">
                    Design is not what it looks like. It is how it operates.
                  </h2>
                  <div className="space-y-5 text-slate-500 leading-relaxed text-[1.05rem]">
                    <p>
                      In a sea of noisy dashboards and fragile pipelines, clarity is a competitive advantage.
                      Data science is incomplete without design — and design is meaningless without solid architecture underneath.
                    </p>
                    <p>
                      I bridge the gap between raw compute power and executive decision-making by applying
                      mathematical rigor to the backend and visual restraint to the frontend.
                      Systems that don't just calculate — they communicate.
                    </p>
                  </div>
                </motion.div>

                <motion.div variants={fadeUp} custom={1} className="space-y-4">
                  {[
                    {
                      Icon: Layers,
                      color: "text-violet-500 bg-violet-50",
                      title: "Authoritative Data",
                      desc: "Clean, audited, strictly modelled — before it ever touches a visual interface."
                    },
                    {
                      Icon: GitBranch,
                      color: "text-sky-500 bg-sky-50",
                      title: "Subtractive Design",
                      desc: "Removing chart junk, heavy borders, and unnecessary colors to let the narrative breathe."
                    },
                    {
                      Icon: Cpu,
                      color: "text-emerald-500 bg-emerald-50",
                      title: "Performant Delivery",
                      desc: "Modern web architecture ensuring insights load instantly, exactly when needed."
                    },
                    {
                      Icon: Globe,
                      color: "text-orange-400 bg-orange-50",
                      title: "Reproducible Science",
                      desc: "Every analysis is version-controlled, documented, and independently verifiable."
                    }
                  ].map((item, i) => (
                    <motion.div
                      key={item.title}
                      variants={fadeUp}
                      custom={i}
                      className="flex items-start gap-5 rounded-2xl border border-slate-100 bg-white p-5 transition-all duration-700 hover:shadow-md hover:border-slate-200"
                      data-testid={`card-principle-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${item.color}`}>
                        <item.Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-1">{item.title}</h4>
                        <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </section>
        </RevealSection>

        {/* ── CTA ── */}
        <RevealSection>
          <section className="py-28 bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-600 relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
              <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
            </div>
            <div className="relative container max-w-3xl mx-auto px-6 text-center">
              <motion.div variants={fadeUp} custom={0}>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 leading-snug">
                  Have data that needs to make sense?
                </h2>
                <p className="text-lg text-white/70 mb-10 leading-relaxed">
                  Whether it's a Tableau dashboard, a statistical model, or a full data platform —
                  let's build something that works and looks the part.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="h-13 px-9 text-base font-semibold rounded-xl bg-white text-violet-700 hover:bg-white/90 transition-all duration-500 shadow-xl shadow-indigo-900/20">
                    <Link href="/contact" data-testid="btn-cta-contact">
                      Start a Conversation <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="h-13 px-9 text-base font-semibold rounded-xl border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-500">
                    <Link href="/blog" data-testid="btn-cta-blog">Read the Blog</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>
        </RevealSection>

      </main>

      <Footer />
    </div>
  );
}
