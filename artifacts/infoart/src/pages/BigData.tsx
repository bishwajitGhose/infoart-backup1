import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function BigData() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="bg-secondary/30 pt-24 pb-16 md:pt-32 md:pb-24 border-b">
          <div className="container max-w-7xl mx-auto px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">Big Data Engineering</h1>
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
              Architecting fault-tolerant, scalable data pipelines that process terabytes of data with sub-second latency. From streaming ingestion to warehouse modeling.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">Distributed Computing</h3>
                <p className="text-muted-foreground mb-6">
                  Expertise in Apache Spark for large-scale data processing. Tuning partitions, managing shuffles, and optimizing execution plans for performance.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Apache Spark', 'Databricks', 'Hadoop', 'EMR'].map(tech => (
                    <span key={tech} className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">{tech}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">Data Orchestration & Modeling</h3>
                <p className="text-muted-foreground mb-6">
                  Building DAGs that don't break. Transforming raw landing zones into rigorous dimensional models using dbt and scheduling them with Airflow.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Apache Airflow', 'dbt', 'Snowflake', 'BigQuery'].map(tech => (
                    <span key={tech} className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">{tech}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">Streaming Architecture</h3>
                <p className="text-muted-foreground mb-6">
                  Real-time data ingestion and event-driven architectures capable of handling massive throughput without dropping messages.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Apache Kafka', 'Kinesis', 'Spark Structured Streaming', 'Pub/Sub'].map(tech => (
                    <span key={tech} className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="sticky top-24 rounded-2xl overflow-hidden border shadow-sm">
                <img src="/images/big-data.png" alt="Big data architecture visualization" className="w-full h-full object-cover aspect-[4/5] md:aspect-auto" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <h4 className="font-semibold text-lg">Cloud Platforms</h4>
                    <p className="text-white/80 text-sm mt-1">Deep expertise across AWS, GCP, and Azure ecosystems for deploying scalable data infrastructure.</p>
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
