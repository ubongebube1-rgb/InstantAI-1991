import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Layers, GitBranch, Server, Database, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Architecture() {
  const layers = [
    {
      title: "Presentation Layer",
      icon: Layers,
      components: [
        "React-based web interface",
        "Mobile-responsive design",
        "Real-time WebSocket connections",
        "Progressive Web App (PWA)"
      ]
    },
    {
      title: "API Gateway",
      icon: GitBranch,
      components: [
        "RESTful API endpoints",
        "GraphQL query interface",
        "Rate limiting & throttling",
        "JWT-based authentication"
      ]
    },
    {
      title: "Orchestration Layer",
      icon: Server,
      components: [
        "Kubernetes cluster management",
        "Service mesh (Istio)",
        "Load balancing",
        "Auto-scaling policies"
      ]
    },
    {
      title: "Processing Layer",
      icon: Zap,
      components: [
        "Dynamic sub-AI creation engine",
        "Natural language processing (NLP)",
        "Sentiment analysis pipeline",
        "Query classification system"
      ]
    },
    {
      title: "Data Layer",
      icon: Database,
      components: [
        "PostgreSQL primary database",
        "Redis caching layer",
        "Elasticsearch for search",
        "S3-compatible object storage"
      ]
    },
    {
      title: "Security Layer",
      icon: Shield,
      components: [
        "WAF (Web Application Firewall)",
        "DDoS protection",
        "End-to-end encryption",
        "Intrusion detection system"
      ]
    }
  ];

  const techStack = {
    "Frontend": ["React 18", "TypeScript", "TailwindCSS", "WebSocket"],
    "Backend": ["Node.js", "Python", "Go", "gRPC"],
    "AI/ML": ["OpenAI GPT-4", "TensorFlow", "PyTorch", "Langchain"],
    "Infrastructure": ["Kubernetes", "Docker", "Terraform", "Cloudflare"],
    "Database": ["PostgreSQL", "Redis", "Elasticsearch", "S3"],
    "Monitoring": ["Prometheus", "Grafana", "Sentry", "DataDog"]
  };

  const dataFlow = [
    {
      step: "1",
      title: "Customer Query Received",
      description: "Customer sends message through web interface or API"
    },
    {
      step: "2",
      title: "API Gateway Processing",
      description: "Request authenticated, validated, and rate-limited"
    },
    {
      step: "3",
      title: "Query Classification",
      description: "AI algorithm analyzes query intent and context"
    },
    {
      step: "4",
      title: "Sub-AI Spawning",
      description: "Specialized AI agent created for query type"
    },
    {
      step: "5",
      title: "Knowledge Base Query",
      description: "Relevant information retrieved from database"
    },
    {
      step: "6",
      title: "Response Generation",
      description: "AI generates contextual, personalized response"
    },
    {
      step: "7",
      title: "Sentiment Analysis",
      description: "Response evaluated for tone and appropriateness"
    },
    {
      step: "8",
      title: "Response Delivered",
      description: "Answer sent back to customer via WebSocket"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center mb-16"
          >
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              System{" "}
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                Architecture
              </span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Enterprise-grade infrastructure designed for scale, security, and performance
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <img
              src="/system-architecture-diagram-OBl18.png"
              alt="System Architecture Diagram"
              className="w-full rounded-lg shadow-2xl border border-border"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="mb-8 text-3xl font-bold text-center">
              Architecture Layers
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {layers.map((layer, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full border-2 hover:border-primary/50 transition-all">
                    <CardHeader>
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20">
                        <layer.icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle>{layer.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {layer.components.map((component, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                            <span className="text-muted-foreground">{component}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold">
              Data Flow & Processing
            </h2>
            <p className="text-lg text-muted-foreground">
              How queries are processed from start to finish
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-600" />
              <div className="space-y-8">
                {dataFlow.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="relative flex gap-6"
                  >
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-2xl font-bold text-white shadow-lg">
                      {item.step}
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="mb-2 text-xl font-semibold">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold">
              Technology Stack
            </h2>
            <p className="text-lg text-muted-foreground">
              Built with industry-leading technologies
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(techStack).map(([category, technologies], index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-2">
                  <CardHeader>
                    <CardTitle>{category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center rounded-full bg-muted px-3 py-1 text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="mb-6 text-3xl font-bold">
              Infrastructure Deployment
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Multi-region deployment with edge computing for optimal performance
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="mb-2 text-3xl font-bold text-primary">5</div>
                  <div className="text-sm text-muted-foreground">
                    Global Regions
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="mb-2 text-3xl font-bold text-primary">200+</div>
                  <div className="text-sm text-muted-foreground">
                    Edge Locations
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="mb-2 text-3xl font-bold text-primary">99.9%</div>
                  <div className="text-sm text-muted-foreground">
                    Uptime SLA
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
