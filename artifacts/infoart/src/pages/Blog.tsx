import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const posts = [
  {
    title: "Mastering ggplot2: Beyond the Defaults",
    excerpt: "How to strip away chart junk and create publication-ready visual narratives using R's premier visualization library.",
    date: "Oct 12, 2023",
    category: "Visualization",
  },
  {
    title: "Spark Tuning for Massive Scale",
    excerpt: "A deep dive into partition strategies, avoiding shuffles, and optimizing memory allocation when processing terabytes of data.",
    date: "Sep 05, 2023",
    category: "Data Engineering",
  },
  {
    title: "Tableau Best Practices for Executive Dashboards",
    excerpt: "Designing for the C-suite requires restraint. Why less is more when building top-level business intelligence interfaces.",
    date: "Aug 18, 2023",
    category: "Visualization",
  },
  {
    title: "Quantitative Methods in Python",
    excerpt: "Translating rigorous statistical theory into scalable scikit-learn and statsmodels pipelines.",
    date: "Jul 22, 2023",
    category: "Analysis",
  },
  {
    title: "Bridging the Gap: React & Data Pipelines",
    excerpt: "Architecting middle-tier APIs that serve complex analytics to front-end dashboards without freezing the browser.",
    date: "Jun 10, 2023",
    category: "Web Dev",
  }
];

export default function Blog() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="bg-secondary/30 pt-24 pb-16 md:pt-32 md:pb-24 border-b">
          <div className="container max-w-7xl mx-auto px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">Insights</h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Thoughts on architecture, statistical rigor, and interface design. 
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post, i) => (
                <Card key={i} className="hover:border-primary/50 transition-colors flex flex-col">
                  <CardHeader>
                    <div className="flex justify-between items-center mb-2">
                      <Badge variant="secondary" className="font-normal">{post.category}</Badge>
                      <span className="text-xs text-muted-foreground">{post.date}</span>
                    </div>
                    <CardTitle className="text-xl leading-tight">{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </CardDescription>
                  </CardContent>
                  <div className="p-6 pt-0 mt-auto">
                    <span className="text-sm font-medium text-primary hover:underline cursor-pointer">Read article &rarr;</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
