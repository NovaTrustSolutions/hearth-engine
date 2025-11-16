import * as React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ProgressBar } from "@/components/ui/progress-bar"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { StatsCard } from "@/components/ui/stats-card"
import { FeatureHighlight } from "@/components/ui/feature-highlight"
import { Timeline } from "@/components/ui/timeline"
import { 
  TrendingUp, 
  Target, 
  Zap, 
  CheckCircle2, 
  Star, 
  Clock,
  Search,
  Rocket,
  Users
} from "lucide-react"
import { cn } from "@/lib/utils"

interface ShowcaseProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  showAll?: boolean
}

const Showcase = React.forwardRef<HTMLDivElement, ShowcaseProps>(
  ({ className, title = "Component Showcase", description = "Explore our professional UI components", showAll = false, ...props }, ref) => {
    const showcaseItems = [
      {
        title: "Enhanced Buttons",
        description: "Multiple variants with professional styling",
        component: (
          <div className="flex flex-wrap gap-3">
            <Button variant="default">Default</Button>
            <Button variant="hero">Hero</Button>
            <Button variant="professional">Professional</Button>
            <Button variant="subtle">Subtle</Button>
            <Button variant="outline">Outline</Button>
          </div>
        )
      },
      {
        title: "Professional Badges",
        description: "Various badge styles for different use cases",
        component: (
          <div className="flex flex-wrap gap-3">
            <Badge variant="default">Default</Badge>
            <Badge variant="professional">Professional</Badge>
            <Badge variant="subtle">Subtle</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
          </div>
        )
      },
      {
        title: "Progress Indicators",
        description: "Multiple progress bar variants",
        component: (
          <div className="space-y-4 w-full">
            <ProgressBar value={75} variant="gradient" showLabel size="lg" />
            <ProgressBar value={60} variant="success" size="md" />
            <ProgressBar value={90} variant="default" size="sm" />
          </div>
        )
      },
      {
        title: "Loading States",
        description: "Professional loading animations",
        component: (
          <div className="flex items-center gap-6">
            <LoadingSpinner variant="default" size="md" />
            <LoadingSpinner variant="beacon" size="md" />
            <LoadingSpinner variant="pulse" size="md" />
          </div>
        )
      },
      {
        title: "Stats Cards",
        description: "Display key metrics with visual appeal",
        component: (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
            <StatsCard
              title="Conversion Rate"
              value="142%"
              change={{ value: 42, type: "increase" }}
              icon={<TrendingUp />}
              variant="highlight"
            />
            <StatsCard
              title="Response Time"
              value="2.4s"
              change={{ value: 15, type: "decrease" }}
              icon={<Clock />}
              variant="default"
            />
            <StatsCard
              title="Satisfaction"
              value="98%"
              icon={<Star />}
              variant="subtle"
            />
          </div>
        )
      },
      {
        title: "Feature Highlights",
        description: "Showcase key features with icons",
        component: (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <FeatureHighlight
              icon={<Target />}
              title="Strategic Focus"
              description="Data-driven approach to growth marketing"
              variant="highlight"
            />
            <FeatureHighlight
              icon={<Zap />}
              title="Quick Results"
              description="See measurable improvements in weeks, not months"
              variant="default"
            />
          </div>
        )
      },
      {
        title: "Timeline Component",
        description: "Professional process visualization",
        component: (
          <div className="w-full">
            <Timeline
              items={[
                {
                  title: "Discovery",
                  description: "Understanding your business and goals",
                  date: "Week 1",
                  variant: "highlight",
                  icon: <Search className="w-5 h-5 text-white" />
                },
                {
                  title: "Strategy",
                  description: "Developing customized growth plan",
                  date: "Week 2",
                  variant: "default",
                  icon: <Target className="w-5 h-5 text-[hsl(var(--brand-beacon-blue))]" />
                },
                {
                  title: "Launch",
                  description: "Executing the strategy with precision",
                  date: "Week 3",
                  variant: "completed",
                  icon: <Rocket className="w-5 h-5 text-green-600" />
                }
              ]}
            />
          </div>
        )
      }
    ]

    const displayedItems = showAll ? showcaseItems : showcaseItems.slice(0, 4)

    return (
      <div
        ref={ref}
        className={cn("w-full", className)}
        {...props}
      >
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-gradient-primary">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {displayedItems.map((item, index) => (
            <Card 
              key={item.title} 
              className="card-professional p-6 hover:scale-[1.02] transition-all duration-500"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4">
                <h3 className="text-xl font-bold mb-2 text-gradient-secondary">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
              <div className="flex justify-center">
                {item.component}
              </div>
            </Card>
          ))}
        </div>

        {!showAll && (
          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              size="lg"
              className="border-[hsl(var(--brand-beacon-blue))] text-[hsl(var(--brand-beacon-blue))] hover:bg-[hsl(var(--brand-beacon-blue))] hover:text-white"
            >
              View All Components
            </Button>
          </div>
        )}
      </div>
    )
  }
)
Showcase.displayName = "Showcase"

export { Showcase }
















