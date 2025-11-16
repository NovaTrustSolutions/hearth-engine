import { useCallback, useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { generateRecommendations, type Recommendation } from "@/utils/analyzer";
import { exportPdfReport } from "@/utils/pdf";
import { AIRobot } from "./AIRobot";
import { DashboardCard } from "./DashboardCard";
import { Sparkles, Download, Edit3, TrendingUp, Zap } from "lucide-react";

const categories = ["SEO", "Performance", "Accessibility", "Content", "UX", "Technical"] as const;

type Category = typeof categories[number];

const severityVariant: Record<string, "default" | "secondary" | "destructive" | "outline" | "professional" | "subtle" | "success" | "warning"> = {
  High: "destructive",
  Medium: "secondary",
  Low: "outline",
};

const difficultyColor: Record<string, string> = {
  Easy: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  Medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  Hard: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
};

const categoryIcons: Record<Category, React.ComponentType<{ className?: string }>> = {
  SEO: TrendingUp,
  Performance: Zap,
  Accessibility: Sparkles,
  Content: Edit3,
  UX: Sparkles,
  Technical: Zap,
};

const categoryColors: Record<Category, string> = {
  SEO: "from-green-500/20 to-emerald-500/20",
  Performance: "from-blue-500/20 to-cyan-500/20",
  Accessibility: "from-purple-500/20 to-violet-500/20",
  Content: "from-orange-500/20 to-amber-500/20",
  UX: "from-pink-500/20 to-rose-500/20",
  Technical: "from-indigo-500/20 to-blue-500/20",
};

export const WebsiteAnalyzer = () => {
  const { toast } = useToast();
  const [url, setUrl] = useState("");
  const [isAnalyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [recs, setRecs] = useState<Recommendation[]>([]);
  const [openPDF, setOpenPDF] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const grouped = useMemo(() => {
    const map: Record<Category, Recommendation[]> = {
      SEO: [], Performance: [], Accessibility: [], Content: [], UX: [], Technical: []
    };
    recs.forEach(r => map[r.category as Category].push(r));
    return map;
  }, [recs]);

  const startAnalysis = useCallback(async () => {
    if (isAnalyzing) return;
    try {
      // Function to normalize and validate URL
      const normalizeUrl = (inputUrl: string): string => {
        let normalizedUrl = inputUrl.trim();
        
        // Remove www. prefix if present
        if (normalizedUrl.startsWith('www.')) {
          normalizedUrl = normalizedUrl.substring(4);
        }
        
        // Add https:// if no protocol is specified
        if (!normalizedUrl.startsWith('http://') && !normalizedUrl.startsWith('https://')) {
          normalizedUrl = 'https://' + normalizedUrl;
        }
        
        return normalizedUrl;
      };

      const isSafeHttpUrl = (u: string) => {
        try {
          const parsed = new URL(u);
          return (parsed.protocol === "http:" || parsed.protocol === "https:") && !!parsed.hostname;
        } catch (error) {
          console.error('URL parsing failed:', error);
          return false;
        }
      };

      // Normalize the URL
      const normalizedUrl = normalizeUrl(url);
      
      if (!isSafeHttpUrl(normalizedUrl)) {
        toast({ title: "Invalid URL", description: "Please enter a valid website URL (e.g., example.com, www.example.com, or https://example.com)", variant: "destructive" });
        return;
      }

      // Update the URL state with the normalized version
      setUrl(normalizedUrl);
      setAnalyzing(true);
      setProgress(0);
      setRecs([]);

      // Smooth progress animation
      for (let i = 0; i <= 90; i += 10) {
        await new Promise(r => setTimeout(r, 120));
        setProgress(i);
      }

      // Generate recommendations locally (no external calls)
      const items = generateRecommendations(normalizedUrl);
      await new Promise(r => setTimeout(r, 400));
      setRecs(items);
      setProgress(100);

      toast({ 
        title: "Analysis complete! ✨", 
        description: "Your AI-powered insights are ready to explore.",
        className: "border-green-500/20 bg-green-50 dark:bg-green-950/20"
      });
    } catch (e) {
      console.error(e);
      toast({ title: "Analysis failed", description: "Please try again.", variant: "destructive" });
    } finally {
      setAnalyzing(false);
    }
  }, [isAnalyzing, url, toast]);


  // Auto-start when the Hero "Try Analyzer" is clicked
  useEffect(() => {
    const handler = (ev: Event) => {
      const e = ev as CustomEvent<{ url?: string }>;
      const urlFromEvent = e.detail?.url || window.location.origin;
      // Prefill URL only if empty to not override user input
      setUrl(prev => prev || urlFromEvent);
      document.getElementById("analyzer")?.scrollIntoView({ behavior: "smooth", block: "start" });
      // Kick off analysis after the state updates
      setTimeout(() => {
        startAnalysis();
      }, 50);
    };

    // Listen for event from Hero button
    window.addEventListener("hb:start-analyzer", handler as EventListener);

    // Also auto-start if the page loads with #analyzer in the URL
    if (window.location.hash.includes("analyzer")) {
      const urlFromHash = window.location.origin;
      setUrl(prev => prev || urlFromHash);
      setTimeout(() => {
        document.getElementById("analyzer")?.scrollIntoView({ behavior: "smooth", block: "start" });
        startAnalysis();
      }, 50);
    }

    return () => window.removeEventListener("hb:start-analyzer", handler as EventListener);
  }, [startAnalysis]);

  const handleDownload = () => {
    if (!name || !email) {
      toast({ title: "Name & email required", description: "Please provide your details to get the PDF.", variant: "destructive" });
      return;
    }
    exportPdfReport(name, email, url, recs);
    setOpenPDF(false);
    toast({ 
      title: "Report downloaded! 📄", 
      description: "Check your downloads for the beautiful PDF report.",
      className: "border-blue-500/20 bg-blue-50 dark:bg-blue-950/20"
    });
  };

  return (
    <section id="analyzer" className="container mx-auto scroll-mt-24 px-4 sm:px-6 py-12 sm:py-16 md:py-20">
      <div className="max-w-6xl mx-auto">
        {/* Header with AI Robot */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex justify-center mb-3 sm:mb-4">
            <AIRobot isAnalyzing={isAnalyzing} />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl bg-gradient-to-r from-[hsl(var(--primary))] via-[hsl(var(--brand-rose))] to-[hsl(var(--brand-purple))] bg-clip-text text-transparent px-4" aria-label="AI-Powered Website Analyzer Heading">
            AI-Powered Website Analyzer
          </h2>
          <p className="text-muted-foreground mt-2 sm:mt-3 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-4">
            Get 20+ actionable insights across SEO, UX, performance, and more with our intelligent analysis engine.
          </p>
        </div>

        {/* Analysis Input */}
        <DashboardCard variant="gradient" className="mb-6 sm:mb-8">
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="flex-1 space-y-2">
              <Label htmlFor="url" className="text-xs sm:text-sm font-medium flex items-center gap-2">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-[hsl(var(--primary))]" />
                Your website URL
              </Label>
              <Input 
                id="url" 
                type="url" 
                inputMode="url" 
                autoCapitalize="none" 
                autoCorrect="off" 
                autoComplete="url"
                aria-label="Website URL to analyze"
                placeholder="example.com" 
                value={url} 
                onChange={(e) => setUrl(e.target.value)}
                className="h-11 sm:h-12 text-sm sm:text-base rounded-xl border-2 border-border/30 focus:border-[hsl(var(--primary))] transition-colors"
              />
            </div>
            <div className="flex items-end w-full">
              <Button 
                variant="hero" 
                size="lg" 
                className="w-full h-11 sm:h-12 rounded-xl bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--brand-rose))] hover:from-[hsl(var(--primary))] hover:to-[hsl(var(--brand-rose))] hover:scale-105 active:scale-95 transition-all duration-300 text-sm sm:text-base font-medium"
                onClick={startAnalysis} 
                disabled={isAnalyzing}
              >
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                {isAnalyzing ? "Analyzing…" : "Analyze Website"}
              </Button>
            </div>
          </div>

          {isAnalyzing && (
            <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3">
              <Progress value={progress} className="h-2 rounded-full" />
              <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-muted-foreground">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-[hsl(var(--primary))] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-[hsl(var(--brand-rose))] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-[hsl(var(--brand-purple))] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
                <span className="hidden sm:inline">Running AI checks: SEO • Accessibility • Performance • UX • Technical</span>
                <span className="sm:hidden">Running AI checks...</span>
              </div>
            </div>
          )}
        </DashboardCard>

        {/* Results Dashboard */}
        {recs.length > 0 && (
          <div className="space-y-8 animate-fade-in">
            {/* Overview Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.slice(0, 4).map((cat) => {
                const Icon = categoryIcons[cat as Category];
                const count = grouped[cat as Category].length;
                return (
                  <DashboardCard key={cat} variant="glass" interactive className="text-center">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${categoryColors[cat as Category]} mb-2`}>
                      <Icon className="w-5 h-5 text-foreground" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">{count}</div>
                    <div className="text-sm text-muted-foreground">{cat} Issues</div>
                  </DashboardCard>
                );
              })}
            </div>

            {/* Detailed Results */}
            <div className="space-y-6">
              {categories.map((cat) => {
                const categoryRecs = grouped[cat as Category];
                if (categoryRecs.length === 0) return null;
                
                const Icon = categoryIcons[cat as Category];
                
                return (
                  <DashboardCard key={cat} variant="elevated" className="overflow-hidden">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${categoryColors[cat as Category]}`}>
                          <Icon className="w-5 h-5 text-foreground" />
                        </div>
                        <h3 className="text-xl font-semibold">{cat}</h3>
                      </div>
                      <Badge variant="secondary" className="rounded-full">
                        {categoryRecs.length} {categoryRecs.length === 1 ? 'item' : 'items'}
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      {categoryRecs.map((r) => (
                        <Card key={r.id} className="p-4 rounded-xl border border-border/30 bg-gradient-to-r from-background to-accent/5 hover:shadow-soft transition-all duration-200">
                          <div className="flex flex-wrap items-start gap-3 justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-foreground mb-1">{r.title}</div>
                              <p className="text-sm text-muted-foreground leading-relaxed">{r.description}</p>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <Badge variant={severityVariant[r.severity]} className="rounded-full">
                                {r.severity}
                              </Badge>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColor[r.difficulty]}`}>
                                {r.difficulty}
                              </span>
                            </div>
                          </div>
                          {(r.before || r.after) && (
                            <div className="mt-3 p-3 bg-muted/30 rounded-lg">
                              <div className="grid gap-2 md:grid-cols-2 text-xs">
                                {r.before && (
                                  <div className="space-y-1">
                                    <span className="font-semibold text-red-600 dark:text-red-400">Before:</span>
                                    <div className="text-muted-foreground">{r.before}</div>
                                  </div>
                                )}
                                {r.after && (
                                  <div className="space-y-1">
                                    <span className="font-semibold text-green-600 dark:text-green-400">After:</span>
                                    <div className="text-muted-foreground">{r.after}</div>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </Card>
                      ))}
                    </div>
                  </DashboardCard>
                );
              })}
            </div>

            {/* Download Section */}
            <DashboardCard variant="gradient" className="text-center">
              <div className="max-w-md mx-auto">
                <h3 className="text-xl font-semibold mb-2">Get Your Complete Report</h3>
                <p className="text-muted-foreground mb-4">Download a beautiful PDF with all insights and implementation guides.</p>
                <Dialog open={openPDF} onOpenChange={setOpenPDF}>
                  <DialogTrigger asChild>
                    <Button variant="hero" className="rounded-xl bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--brand-rose))] hover:scale-105 transition-all duration-300">
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF Report
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="rounded-2xl">
                    <DialogHeader>
                      <DialogTitle className="text-center">Get Your AI Analysis Report</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input 
                          id="name" 
                          value={name} 
                          onChange={(e) => setName(e.target.value)} 
                          placeholder="Jane Doe"
                          className="rounded-xl"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          value={email} 
                          onChange={(e) => setEmail(e.target.value)} 
                          placeholder="jane@company.com"
                          className="rounded-xl"
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button 
                        variant="hero" 
                        onClick={handleDownload}
                        className="w-full rounded-xl bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--brand-rose))]"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Generate Beautiful PDF
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </DashboardCard>
          </div>
        )}

        <p className="text-xs text-muted-foreground mt-6 text-center max-w-2xl mx-auto">
          Our AI analyzer provides instant insights based on industry best practices. For comprehensive live crawling and server-side analysis, connect with our team to discuss advanced integrations.
        </p>
      </div>
    </section>
  );
};

export default WebsiteAnalyzer;
