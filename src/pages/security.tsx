import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, Key, Users, FileCheck, Eye, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Security() {
  const securityFeatures = [
    {
      icon: Key,
      title: "Multi-Factor Authentication",
      description: "Multiple authentication methods for enhanced security",
      details: [
        "Time-based One-Time Password (TOTP)",
        "WebAuthn with hardware keys",
        "Biometric authentication (fingerprint, face ID)",
        "SMS and email verification backup",
        "Authentication app integration (Google Authenticator, Authy)"
      ]
    },
    {
      icon: Users,
      title: "Role-Based Access Control",
      description: "Granular permissions for team management",
      details: [
        "Custom role creation and management",
        "Permission-based resource access",
        "Team hierarchy and delegation",
        "Activity logging and audit trails",
        "Temporary access grants"
      ]
    },
    {
      icon: Lock,
      title: "Data Encryption",
      description: "End-to-end encryption for all data",
      details: [
        "AES-256 encryption at rest",
        "TLS 1.3 for data in transit",
        "Encrypted database backups",
        "Secure key management (AWS KMS)",
        "Zero-knowledge architecture options"
      ]
    },
    {
      icon: FileCheck,
      title: "Compliance & Certifications",
      description: "Industry-standard compliance and audits",
      details: [
        "SOC 2 Type II certified",
        "ISO 27001 certified",
        "GDPR compliant",
        "HIPAA compliant options",
        "Regular third-party security audits"
      ]
    },
    {
      icon: Eye,
      title: "Session Management",
      description: "Secure session handling and monitoring",
      details: [
        "JWT-based authentication tokens",
        "Automatic session expiration",
        "Device tracking and management",
        "Concurrent session limits",
        "Remote session termination"
      ]
    },
    {
      icon: Shield,
      title: "API Security",
      description: "Comprehensive API protection",
      details: [
        "API key management",
        "Rate limiting and throttling",
        "IP whitelisting",
        "OAuth 2.0 support",
        "Webhook signature verification"
      ]
    }
  ];

  const registrationProcess = [
    {
      step: "1",
      title: "Company Registration",
      description: "Register your business with company details and verification"
    },
    {
      step: "2",
      title: "Admin Account Setup",
      description: "Create primary administrator account with MFA enabled"
    },
    {
      step: "3",
      title: "Team Member Invites",
      description: "Invite team members and assign appropriate roles"
    },
    {
      step: "4",
      title: "Security Configuration",
      description: "Configure security policies and authentication requirements"
    }
  ];

  const certifications = [
    { name: "SOC 2 Type II", status: "Certified" },
    { name: "ISO 27001", status: "Certified" },
    { name: "GDPR", status: "Compliant" },
    { name: "HIPAA", status: "Compliant" },
    { name: "PCI DSS", status: "Certified" },
    { name: "CCPA", status: "Compliant" }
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
              Enterprise-Grade{" "}
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                Security
              </span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Your data security is our top priority. Multi-layered protection for complete peace of mind.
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
              src="/security-authentication-nmk_D.png"
              alt="Security Framework"
              className="w-full rounded-lg shadow-2xl border border-border"
            />
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-20">
            {securityFeatures.map((feature, index) => (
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
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                    <ul className="space-y-2">
                      {feature.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                          <span className="text-muted-foreground">{detail}</span>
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
              Business Sign-In Process
            </h2>
            <p className="text-lg text-muted-foreground">
              Streamlined registration with enterprise security
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {registrationProcess.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="border-2">
                    <CardContent className="p-6">
                      <div className="flex gap-4 items-start">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-xl font-bold text-white">
                          {item.step}
                        </div>
                        <div className="flex-1">
                          <h3 className="mb-2 text-xl font-semibold">
                            {item.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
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
              Compliance & Certifications
            </h2>
            <p className="text-lg text-muted-foreground">
              Meeting the highest industry standards
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="border-2">
                    <CardContent className="p-6 text-center">
                      <div className="mb-2 text-xl font-bold">
                        {cert.name}
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-full bg-green-500/10 px-3 py-1 text-sm font-medium text-green-600 dark:text-green-400">
                        <CheckCircle2 className="h-4 w-4" />
                        {cert.status}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
