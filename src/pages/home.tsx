import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Zap, Shield, TrendingUp, DollarSign, Users, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const features = [
    {
      icon: Zap,
      title: "Instant Response",
      description: "Sub-500ms response time with dynamic sub-AI creation for zero wait times",
      metric: "<500ms"
    },
    {
      icon: CheckCircle2,
      title: "80% Auto-Resolution",
      description: "Proprietary algorithm instantly assesses and resolves customer queries",
      metric: "80%"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "SOC 2, ISO 27001 certified with MFA and role-based access control",
      metric: "100%"
    },
    {
      icon: DollarSign,
      title: "Cost-Effective",
      description: "Reduce customer service costs by up to 60% with AI automation",
      metric: "-60%"
    }
  ];

  const stats = [
    { value: "10K+", label: "Active Businesses" },
    { value: "5M+", label: "Conversations/Month" },
    { value: "99.9%", label: "Uptime" },
    { value: "<500ms", label: "Avg Response Time" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-background" />
        <div className="container relative mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-4xl text-center"
          >
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl">
              Instant AI Customer Service for{" "}
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                Small Businesses
              </span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground sm:text-xl md:text-2xl">
              Zero wait times. 80% auto-resolution. Enterprise-grade security.
              Transform your customer service with dynamic AI technology.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/signup">
                <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-lg px-8">
                  Start Free Trial
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Book Demo
                </Button>
              </Link>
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
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Why CloudAI Connect?
            </h2>
            <p className="text-lg text-muted-foreground">
              Enterprise features designed specifically for small business needs
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="mb-2 text-2xl font-bold text-primary">
                      {feature.metric}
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

      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Revolutionary System Architecture
            </h2>
            <p className="text-lg text-muted-foreground">
              Dynamic sub-AI creation for instant query assessment
            </p>
          </motion.div>

          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="/system-architecture-diagram-OBl18.png"
                alt="System Architecture"
                className="rounded-lg shadow-2xl border border-border"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold">
                  How It Works
                </h3>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold">Instant Query Assessment</h4>
                      <p className="text-muted-foreground">
                        Proprietary algorithm analyzes customer queries in real-time
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold">Dynamic Sub-AI Creation</h4>
                      <p className="text-muted-foreground">
                        Specialized AI agents spawn instantly for each query type
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold">Real-Time Processing</h4>
                      <p className="text-muted-foreground">
                        Sub-500ms response time with sentiment monitoring
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold">
                      4
                    </div>
                    <div>
                      <h4 className="font-semibold">Auto-Scaling Infrastructure</h4>
                      <p className="text-muted-foreground">
                        Handles traffic spikes without degradation
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <Link to="/architecture">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Learn More About Architecture
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </motion.div>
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
              Trusted by Small Businesses Worldwide
            </h2>
          </motion.div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="mb-2 text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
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
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">
              Ready to Transform Your Customer Service?
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Join thousands of small businesses delivering instant, intelligent customer support
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/signup">
                <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-lg px-8">
                  Start Free Trial
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  View Pricing
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
