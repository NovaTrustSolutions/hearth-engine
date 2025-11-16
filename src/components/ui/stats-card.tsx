import * as React from "react"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface StatsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  value: string | number
  change?: {
    value: number
    type: "increase" | "decrease" | "neutral"
  }
  icon?: React.ReactNode
  variant?: "default" | "highlight" | "subtle"
}

const StatsCard = React.forwardRef<HTMLDivElement, StatsCardProps>(
  ({ className, title, value, change, icon, variant = "default", ...props }, ref) => {
    const variantClasses = {
      default: "bg-card border border-border/50 shadow-sm hover:shadow-md",
      highlight: "bg-gradient-to-br from-[hsl(var(--brand-beacon-red)/0.05)] to-[hsl(var(--brand-flame-orange)/0.05)] border border-[hsl(var(--brand-beacon-red)/0.1)] shadow-md hover:shadow-lg",
      subtle: "bg-[hsl(var(--brand-beacon-blue)/0.02)] border border-[hsl(var(--brand-beacon-blue)/0.1)] shadow-sm hover:shadow-md"
    }

    const getChangeIcon = () => {
      if (!change) return null
      
      switch (change.type) {
        case "increase":
          return <TrendingUp className="w-4 h-4 text-green-600" />
        case "decrease":
          return <TrendingDown className="w-4 h-4 text-red-600" />
        case "neutral":
          return <Minus className="w-4 h-4 text-gray-500" />
        default:
          return null
      }
    }

    const getChangeColor = () => {
      if (!change) return ""
      
      switch (change.type) {
        case "increase":
          return "text-green-600"
        case "decrease":
          return "text-red-600"
        case "neutral":
          return "text-gray-500"
        default:
          return ""
      }
    }

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-xl p-6 transition-all duration-300 hover:scale-[1.02]",
          variantClasses[variant],
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between mb-4">
          {icon && (
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(var(--brand-beacon-red)/0.1)] to-[hsl(var(--brand-flame-orange)/0.1)] flex items-center justify-center">
              {icon}
            </div>
          )}
          {change && (
            <div className="flex items-center gap-1 text-sm">
              {getChangeIcon()}
              <span className={cn("font-medium", getChangeColor())}>
                {change.value > 0 ? "+" : ""}{change.value}%
              </span>
            </div>
          )}
        </div>
        
        <div className="space-y-2">
          <div className="text-3xl font-bold text-foreground">
            {value}
          </div>
          <div className="text-sm text-muted-foreground font-medium">
            {title}
          </div>
        </div>
      </div>
    )
  }
)
StatsCard.displayName = "StatsCard"

export { StatsCard }

