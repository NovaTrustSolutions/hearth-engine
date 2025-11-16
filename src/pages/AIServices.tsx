import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import BrandHeader from "@/components/BrandHeader";
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const AIServices = () => {
  const navigate = useNavigate();
  
  // Simple ROI Calculator state
  const [visitors, setVisitors] = useState<number>(10000);
  const [convRate, setConvRate] = useState<number>(2.0); // %
  const [aov, setAov] = useState<number>(80); // Average Order/Lead Value
  const [uplift, setUplift] = useState<number>(15); // % expected uplift with AI

  // Navigation function to handle scrolling to sections
  const scrollToSection = (sectionId: string) => {
    navigate('/', { state: { scrollTo: sectionId } });
  };

  const { baselineRevenue, upliftRevenue, postRevenue } = useMemo(() => {
    const base = visitors * (convRate / 100) * aov;
    const post = visitors * ((convRate * (1 + uplift / 100)) / 100) * aov;
    return {
      baselineRevenue: base,
      upliftRevenue: Math.max(post - base, 0),
      postRevenue: post,
    };
  }, [visitors, convRate, aov, uplift]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Services — Hearth Beacon Marketing",
    provider: {
      "@type": "Organization",
      name: "Hearth Beacon Marketing",
    },
    serviceType: "AI Marketing Services",
    areaServed: { "@type": "Country", name: "United States" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI Growth Lab",
      itemListElement: [
        {
          "@type": "Offer",
          name: "AI Revenue Copilot",
          description: "Always-on AI assistant for acquisition, CRO, and reporting.",
        },
        {
          "@type": "Offer",
          name: "Automation Sprints",
          description: "90-day sprints to automate workflows and content ops.",
        },
        {
          "@type": "Offer",
          name: "Analytics Insights",
          description: "LLM-powered analytics with proactive alerts and insights.",
        },
      ],
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>AI Services for Growth — Hearth Beacon Marketing</title>
        <meta name="description" content="AI revenue copilot, automation sprints, and analytics insights to grow revenue. See projected ROI with our interactive calculator." />
        <link rel="canonical" href="/ai-services" />
        <meta property="og:title" content="AI Services for Growth — Hearth Beacon Marketing" />
        <meta property="og:description" content="AI revenue copilot, automation sprints, and analytics insights to grow revenue." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <BrandHeader />

      <main>
        <section className="container mx-auto py-12 md:py-16">
          <header className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl leading-tight">AI Services for Revenue Growth</h1>
            <p className="mt-4 text-muted-foreground text-lg">
              Productized AI offerings designed to compound acquisition, conversion, and LTV.
            </p>
          </header>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <Card className="p-6">
              <Badge variant="secondary">Flagship</Badge>
              <h2 className="mt-3 text-xl font-semibold">AI Revenue Copilot</h2>
              <p className="mt-2 text-muted-foreground">
                Always-on assistant that monitors funnels, drafts experiments, and surfaces insights with plain-language reports.
              </p>
              <ul className="mt-3 list-disc pl-5 text-sm text-muted-foreground">
                <li>Weekly growth opportunities ranked by impact</li>
                <li>Auto-generated tests for SEO/CRO</li>
                <li>Executive summaries and alerts</li>
              </ul>
              <div className="mt-4 flex gap-2">
                <Button variant="hero" onClick={() => scrollToSection('contact')}>
                  Get Proposal
                </Button>
                <Button variant="outline" onClick={() => scrollToSection('analyzer')}>
                  Try Analyzer
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold">Automation Sprints</h2>
              <p className="mt-2 text-muted-foreground">
                90-day build cycles to automate content ops, lead routing, enrichment, and reporting.
              </p>
              <ul className="mt-3 list-disc pl-5 text-sm text-muted-foreground">
                <li>Audit → Build → Train → Handoff</li>
                <li>Roadmap with impact/difficulty</li>
                <li>Playbooks and Loom training</li>
              </ul>
              <div className="mt-4">
                <Button variant="outline" onClick={() => scrollToSection('contact')}>
                  Book a Sprint
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold">Analytics Insights</h2>
              <p className="mt-2 text-muted-foreground">
                LLM-enhanced analytics to answer "why" not just "what"—with proactive anomaly detection.
              </p>
              <ul className="mt-3 list-disc pl-5 text-sm text-muted-foreground">
                <li>Natural-language deep dives</li>
                <li>Attribution sanity checks</li>
                <li>Slack/Email alerts with actions</li>
              </ul>
              <div className="mt-4">
                <Button variant="outline" onClick={() => scrollToSection('contact')}>
                  Request Demo
                </Button>
              </div>
            </Card>
          </div>
        </section>

        <section className="container mx-auto py-12 md:py-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center">
              <h2 className="font-display text-3xl">AI ROI Calculator</h2>
              <p className="mt-2 text-muted-foreground">Estimate monthly revenue impact from AI-driven conversion and efficiency gains.</p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 items-start">
              <Card className="p-6">
                <div className="grid gap-4">
                  <div>
                    <Label htmlFor="visitors">Monthly Visitors</Label>
                    <Input id="visitors" type="number" inputMode="numeric" value={visitors}
                      onChange={(e) => setVisitors(Math.max(0, Number(e.target.value)))} />
                  </div>
                  <div>
                    <Label htmlFor="conv">Current Conversion Rate (%)</Label>
                    <Input id="conv" type="number" step="0.1" value={convRate}
                      onChange={(e) => setConvRate(Math.max(0, Number(e.target.value)))} />
                  </div>
                  <div>
                    <Label htmlFor="aov">Avg Order/Lead Value ($)</Label>
                    <Input id="aov" type="number" step="1" value={aov}
                      onChange={(e) => setAov(Math.max(0, Number(e.target.value)))} />
                  </div>
                  <div>
                    <Label htmlFor="uplift">Expected AI Uplift (%)</Label>
                    <Input id="uplift" type="number" step="1" value={uplift}
                      onChange={(e) => setUplift(Math.max(0, Number(e.target.value)))} />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-semibold">Projected Impact</h3>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Baseline monthly revenue</dt>
                    <dd className="font-medium">{currency.format(baselineRevenue)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Estimated AI-driven uplift</dt>
                    <dd className="font-medium">{currency.format(upliftRevenue)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2">
                    <dt className="">Projected post-AI revenue</dt>
                    <dd className="font-semibold">{currency.format(postRevenue)}</dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs text-muted-foreground">Assumes uplift comes from improved targeting, messaging, and automation. Results vary.</p>
                <div className="mt-4 flex gap-2">
                  <Button variant="hero" onClick={() => scrollToSection('contact')}>
                    Discuss Custom Plan
                  </Button>
                  <Button variant="outline" onClick={() => scrollToSection('analyzer')}>
                    Get Free Analysis
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AIServices;
