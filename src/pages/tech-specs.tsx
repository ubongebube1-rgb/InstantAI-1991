import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Server, Database, Zap, Globe, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function TechSpecs() {
  const performanceMetrics = [
    { metric: "Response Time", value: "<500ms", description: "Average AI response latency" },
    { metric: "Uptime", value: "99.9%", description: "Service availability guarantee" },
    { metric: "Throughput", value: "10K req/s", description: "Requests per second capacity" },
    { metric: "Concurrent Users", value: "100K+", description: "Simultaneous connections" },
    { metric: "Data Processing", value: "1M msgs/day", description: "Daily message processing" },
    { metric: "Auto-Resolution", value: "80%", description: "Queries resolved without human" }
  ];

  const techStack = {
    "Frontend": {
      icon: Code,
      technologies: [
        { name: "React 18", description: "UI framework with concurrent features" },
        { name: "TypeScript", description: "Type-safe JavaScript" },
        { name: "WebSocket", description: "Real-time bidirectional communication" },
        { name: "TailwindCSS", description: "Utility-first CSS framework" }
      ]
    },
    "Backend": {
      icon: Server,
      technologies: [
        { name: "Node.js", description: "JavaScript runtime" },
        { name: "Python", description: "AI/ML processing" },
        { name: "Go", description: "High-performance services" },
        { name: "gRPC", description: "Microservice communication" }
      ]
    },
    "AI/ML": {
      icon: Zap,
      technologies: [
        { name: "OpenAI GPT-4", description: "Advanced language model" },
        { name: "TensorFlow", description: "Machine learning framework" },
        { name: "PyTorch", description: "Deep learning platform" },
        { name: "Langchain", description: "LLM application framework" }
      ]
    },
    "Database": {
      icon: Database,
      technologies: [
        { name: "PostgreSQL", description: "Primary relational database" },
        { name: "Redis", description: "In-memory cache & sessions" },
        { name: "Elasticsearch", description: "Search & analytics engine" },
        { name: "S3", description: "Object storage" }
      ]
    },
    "Infrastructure": {
      icon: Globe,
      technologies: [
        { name: "Kubernetes", description: "Container orchestration" },
        { name: "Docker", description: "Containerization" },
        { name: "Terraform", description: "Infrastructure as code" },
        { name: "Cloudflare", description: "CDN & edge computing" }
      ]
    },
    "Monitoring": {
      icon: TrendingUp,
      technologies: [
        { name: "Prometheus", description: "Metrics collection" },
        { name: "Grafana", description: "Visualization dashboards" },
        { name: "Sentry", description: "Error tracking" },
        { name: "DataDog", description: "Full-stack observability" }
      ]
    }
  };

  const apiEndpoints = [
    {
      method: "POST",
      endpoint: "/api/v1/conversations",
      description: "Create new conversation"
    },
    {
      method: "GET",
      endpoint: "/api/v1/conversations/:id",
      description: "Retrieve conversation history"
    },
    {
      method: "POST",
      endpoint: "/api/v1/messages",
      description: "Send message to AI"
    },
    {
      method: "GET",
      endpoint: "/api/v1/analytics",
      description: "Retrieve analytics data"
    },
    {
      method: "POST",
      endpoint: "/api/v1/webhooks",
      description: "Configure webhook endpoints"
    }
  ];

  const integrations = [
    "Salesforce CRM",
    "HubSpot",
    "Zendesk",
    "Intercom",
    "Slack",
    "Microsoft Teams",
    "Zapier",
    "Webhooks",
    "REST API",
    "GraphQL API"
  ];

  const deploymentOptions = [
    {
      name: "Cloud (Shared)",
      description: "Multi-tenant SaaS deployment",
      features: ["Quick setup", "Managed infrastructure", "Automatic updates", "Cost-effective"]
    },
    {
      name: "Cloud (Dedicated)",
      description: "Single-tenant dedicated resources",
      features: ["Isolated infrastructure", "Custom configuration", "Enhanced security", "Guaranteed resources"]
    },
    {
      name: "On-Premise",
      description: "Self-hosted deployment",
      features: ["Full control", "Data sovereignty", "Custom compliance", "Air-gapped options"]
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
              Technical{" "}
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                Specifications
              </span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Comprehensive technical details and performance metrics
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <h2 className="mb-8 text-3xl font-bold text-center">
              Performance Metrics
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {performanceMetrics.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="border-2 text-center">
                    <CardContent className="p-6">
                      <div className="mb-2 text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                        {item.value}
                      </div>
                      <div className="mb-1 text-sm font-semibold">
                        {item.metric}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {item.description}
                      </div>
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
              Technology Stack
            </h2>
            <p className="text-lg text-muted-foreground">
              Built with industry-leading technologies
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(techStack).map(([category, data], index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-2">
                  <CardHeader>
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20">
                      <data.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {data.technologies.map((tech, idx) => (
                        <div key={idx}>
                          <div className="font-medium text-sm">{tech.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {tech.description}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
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
              API Documentation
            </h2>
            <p className="text-lg text-muted-foreground">
              RESTful API with comprehensive endpoints
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-2">
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {apiEndpoints.map((endpoint, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="p-6"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                        <span className={`inline-flex items-center justify-center rounded-md px-3 py-1 text-xs font-medium ${
                          endpoint.method === "GET" 
                            ? "bg-blue-500/10 text-blue-600 dark:text-blue-400" 
                            : "bg-green-500/10 text-green-600 dark:text-green-400"
                        }`}>
                          {endpoint.method}
                        </span>
                        <code className="flex-1 text-sm font-mono">
                          {endpoint.endpoint}
                        </code>
                        <span className="text-sm text-muted-foreground">
                          {endpoint.description}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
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
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold">
              Integration Capabilities
            </h2>
            <p className="text-lg text-muted-foreground">
              Connect with your existing tools seamlessly
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center gap-3">
              {integrations.map((integration, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className="inline-flex items-center rounded-full border-2 border-border bg-background px-4 py-2 text-sm font-medium hover:border-primary/50 transition-all"
                >
                  {integration}
                </motion.span>
              ))}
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
              Deployment Options
            </h2>
            <p className="text-lg text-muted-foreground">
              Choose the deployment that fits your needs
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
            {deploymentOptions.map((option, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-2">
                  <CardHeader>
                    <CardTitle>{option.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {option.description}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {option.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
