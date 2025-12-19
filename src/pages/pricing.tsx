import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, HelpCircle, Zap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  const plans = [
    {
      name: "Starter",
      description: "Perfect for small teams getting started",
      price: { monthly: 99, annual: 950 },
      features: [
        "1,000 conversations/month",
        "1 agent seat",
        "Basic AI responses",
        "Email support",
        "Standard security",
        "API access",
        "Basic analytics"
      ],
      popular: false
    },
    {
      name: "Professional",
      description: "For growing businesses with higher volume",
      price: { monthly: 299, annual: 2870 },
      features: [
        "5,000 conversations/month",
        "3 agent seats",
        "Advanced AI responses",
        "Priority email & chat support",
        "Enhanced security + MFA",
        "Full API access",
        "Advanced analytics",
        "Custom integrations",
        "Sentiment analysis"
      ],
      popular: true
    },
    {
      name: "Business",
      description: "For established businesses with complex needs",
      price: { monthly: 799, annual: 7670 },
      features: [
        "20,000 conversations/month",
        "10 agent seats",
        "Premium AI responses",
        "24/7 phone & chat support",
        "Enterprise security + SSO",
        "Dedicated API endpoints",
        "Custom analytics dashboards",
        "Priority integrations",
        "Advanced sentiment analysis",
        "Custom AI training",
        "Dedicated account manager"
      ],
      popular: false
    },
    {
      name: "Enterprise",
      description: "Unlimited scale for large organizations",
      price: { monthly: null, annual: null },
      features: [
        "Unlimited conversations",
        "Unlimited agent seats",
        "Custom AI models",
        "White-glove support",
        "Enterprise SSO + SAML",
        "Private cloud deployment",
        "Custom SLA guarantees",
        "Advanced compliance",
        "Dedicated infrastructure",
        "Custom integrations",
        "On-premise options",
        "Executive account team"
      ],
      popular: false
    }
  ];

  const additionalServices = [
    {
      name: "Professional Services",
      price: "Starting at $5,000",
      features: [
        "Custom AI model training",
        "Data migration assistance",
        "Integration development",
        "Workflow optimization"
      ]
    },
    {
      name: "Training & Onboarding",
      price: "Starting at $2,000",
      features: [
        "Team training sessions",
        "Best practices workshop",
        "Documentation creation",
        "Ongoing consultation"
      ]
    }
  ];

  const faqs = [
    {
      question: "Can I change plans at any time?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any differences."
    },
    {
      question: "What happens if I exceed my conversation limit?",
      answer: "We'll notify you when you reach 80% of your limit. Overages are billed at $0.10 per conversation."
    },
    {
      question: "Is there a free trial?",
      answer: "Yes! All plans include a 14-day free trial with full access to all features. No credit card required."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, ACH transfers, and wire transfers for Enterprise plans."
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 30-day money-back guarantee on all annual plans. Monthly plans can be cancelled anytime."
    },
    {
      question: "What's included in support?",
      answer: "Support level varies by plan, ranging from email support to 24/7 phone support with dedicated account management."
    }
  ];

  const getPrice = (plan: typeof plans[0]) => {
    if (!plan.price.monthly) return "Custom";
    return billingCycle === "monthly" 
      ? `$${plan.price.monthly}`
      : `$${Math.round(plan.price.annual / 12)}`;
  };

  const getSavings = () => {
    const monthlyTotal = plans[1].price.monthly * 12;
    const annualTotal = plans[1].price.annual;
    const savings = Math.round(((monthlyTotal - annualTotal) / monthlyTotal) * 100);
    return savings;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center mb-12"
          >
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Simple,{" "}
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                Transparent Pricing
              </span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl mb-8">
              Choose the perfect plan for your business. All plans include a 14-day free trial.
            </p>

            <div className="inline-flex items-center gap-4 rounded-full bg-muted p-1">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                  billingCycle === "monthly"
                    ? "bg-background shadow-sm"
                    : "text-muted-foreground"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("annual")}
                className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                  billingCycle === "annual"
                    ? "bg-background shadow-sm"
                    : "text-muted-foreground"
                }`}
              >
                Annual
                <span className="ml-2 text-xs text-green-600 dark:text-green-400">
                  Save {getSavings()}%
                </span>
              </button>
            </div>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-4 mb-20">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className={`h-full relative ${plan.popular ? 'border-primary border-2 shadow-lg' : 'border-2'}`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-1 text-sm font-medium text-white">
                        <Zap className="h-3 w-3" />
                        Most Popular
                      </span>
                    </div>
                  )}
                  <CardHeader className="text-center pb-8 pt-8">
                    <CardTitle className="mb-2 text-2xl">{plan.name}</CardTitle>
                    <p className="text-sm text-muted-foreground mb-4">
                      {plan.description}
                    </p>
                    <div className="mb-2">
                      <span className="text-4xl font-bold">
                        {getPrice(plan)}
                      </span>
                      {plan.price.monthly && (
                        <span className="text-muted-foreground">/mo</span>
                      )}
                    </div>
                    {plan.price.monthly && billingCycle === "annual" && (
                      <p className="text-xs text-muted-foreground">
                        Billed annually at ${plan.price.annual}
                      </p>
                    )}
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <Check className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to={plan.price.monthly ? "/signup" : "/contact"}>
                      <Button 
                        className={`w-full ${plan.popular ? 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700' : ''}`}
                        variant={plan.popular ? "default" : "outline"}
                      >
                        {plan.price.monthly ? "Start Free Trial" : "Contact Sales"}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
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
              Additional Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Professional services to maximize your success
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-2">
                  <CardHeader>
                    <CardTitle className="text-xl">{service.name}</CardTitle>
                    <p className="text-2xl font-bold text-primary">
                      {service.price}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <Check className="h-4 w-4 shrink-0 text-primary mt-0.5" />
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
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <Card className="border-2">
                  <CardContent className="p-6">
                    <div className="flex gap-3">
                      <HelpCircle className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                      <div>
                        <h3 className="font-semibold mb-2">{faq.question}</h3>
                        <p className="text-sm text-muted-foreground">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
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
