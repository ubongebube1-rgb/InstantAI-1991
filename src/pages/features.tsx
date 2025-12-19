import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Zap, Brain, TrendingUp, Shield, Database, Network, BarChart3, Lock } from "lucide-react";
import { motion } from "framer-motion";

export default function Features() {
  const mainFeatures = [
    {
      icon: Brain,
      title: "Dynamic Sub-AI Creation",
      description: "Proprietary Instant Query Assessment Algorithm",
      details: [
        "Real-time query classification and routing",
        "Specialized AI agents spawn on-demand for each query type",
        "Context-aware response generation",
        "Automatic knowledge base integration",
        "Multi-turn conversation handling"
      ],
      image: "/ai-chatbot-interface-2gm6M.png"
    },
    {
      icon: Zap,
      title: "Real-Time Processing & Analysis",
      description: "Sub-500ms response time with sentiment monitoring",
      details: [
        "Edge computing for minimal latency",
        "Real-time sentiment analysis and escalation",
        "Live conversation monitoring dashboard",
        "Automatic quality scoring",
        "Instant feedback loops for continuous improvement"
      ],
      image: "/analytics-dashboard-qxzq4.png"
    },
    {
      icon: TrendingUp,
      title: "Scalability & Infrastructure",
      description: "Auto-scaling capabilities for unlimited growth",
      details: [
        "Kubernetes-orchestrated microservices",
        "Global CDN with edge caching",
        "Auto-scaling based on traffic patterns",
        "Zero-downtime deployments",
        "99.9% uptime SLA"
      ],
      image: "/scalability-infrastructure-_Uhdd.png"
    },
    {
      icon: Shield,
      title: "Enterprise Security Framework",
      description: "MFA and business sign-in protocols",
      details: [
        "Multi-factor authentication (TOTP, WebAuthn, Biometric)",
        "Role-based access control (RBAC)",
        "End-to-end encryption (AES-256)",
        "SOC 2 Type II & ISO 27001 certified",
        "GDPR and HIPAA compliant"
      ],
      image: "/security-authentication-nmk_D.png"
    }
  ];

  const additionalFeatures = [
    {
      icon: Database,
      title: "Advanced Analytics",
      description: "Comprehensive insights into customer interactions"
    },
    {
      icon: Network,
      title: "Seamless Integrations",
      description: "Connect with your existing tools and workflows"
    },
    {
      icon: BarChart3,
      title: "Performance Metrics",
      description: "Real-time KPIs and reporting dashboards"
    },
    {
      icon: Lock,
      title: "Data Privacy",
      description: "Complete control over your customer data"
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
              Powerful Features for{" "}
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                Modern Customer Service
              </span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Enterprise-grade capabilities designed specifically for small business needs
            </p>
          </motion.div>

          <div className="space-y-24">
            {mainFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className={`grid gap-12 lg:grid-cols-2 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="rounded-lg shadow-2xl border border-border"
                    />
                  </div>

                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="mb-3 text-3xl font-bold">{feature.title}</h2>
                    <p className="mb-6 text-lg text-muted-foreground">
                      {feature.description}
                    </p>
                    <ul className="space-y-3">
                      {feature.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start gap-3">
                          <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" />
                          <span className="text-foreground">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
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
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Additional Capabilities
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to deliver exceptional customer service
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-2 hover:border-primary/50 transition-all">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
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
