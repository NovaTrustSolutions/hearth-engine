import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Search, BarChart3, Zap, CheckCircle } from "lucide-react";

const ProcessSection = () => {
  const steps = [
    {
      step: 1,
      title: "Website Analysis",
      description: "AI-powered analysis of your website's performance, SEO, and user experience metrics.",
      icon: Search,
      features: ["Performance metrics", "SEO analysis", "User experience audit"]
    },
    {
      step: 2,
      title: "Data Processing",
      description: "Advanced algorithms process and organize your website data for actionable insights.",
      icon: BarChart3,
      features: ["Data structuring", "Pattern recognition", "Automated categorization"]
    },
    {
      step: 3,
      title: "Optimization Report",
      description: "Receive comprehensive reports with specific recommendations and priority actions.",
      icon: Zap,
      features: ["Actionable insights", "Priority recommendations", "Performance benchmarks"]
    },
    {
      step: 4,
      title: "Implementation",
      description: "Apply optimizations with our guided implementation process and track improvements.",
      icon: CheckCircle,
      features: ["Guided implementation", "Progress tracking", "Performance monitoring"]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Our Process
          </Badge>
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            How We Transform Your Website
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our systematic approach ensures comprehensive analysis and actionable improvements
            that drive real results for your business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent transform -translate-x-1/2 z-0" />
              )}

              <Card className="relative z-10 h-full hover:shadow-lg transition-all duration-300 border-primary/10 hover:border-primary/30">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-sm font-medium text-primary mb-2">Step {step.step}</div>
                  <CardTitle className="text-xl mb-2">{step.title}</CardTitle>
                  <CardDescription className="text-base">{step.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {step.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                        <ArrowRight className="w-3 h-3 mr-2 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground">
            Ready to transform your website? Get started with our AI-powered analysis today.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
