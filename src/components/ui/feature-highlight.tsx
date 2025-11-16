import * as React from "react"
import { cn } from "@/lib/utils"
import { CheckCircle2 } from "lucide-react"

interface FeatureHighlightProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode
  title: string
  description: string
  variant?: "default" | "highlight" | "subtle"
  size?: "sm" | "md" | "lg"
}

const FeatureHighlight = React.forwardRef<HTMLDivElement, FeatureHighlightProps>(
  ({ className, icon, title, description, variant = "default", size = "md", ...props }, ref) => {
    const sizeClasses = {
      sm: "p-4",
      md: "p-6",
      lg: "p-8"
    }

    const variantClasses = {
      default: "bg-card border border-border/50 shadow-sm hover:shadow-md",
      highlight: "bg-gradient-to-br from-[hsl(var(--brand-beacon-red)/0.05)] to-[hsl(var(--brand-flame-orange)/0.05)] border border-[hsl(var(--brand-beacon-red)/0.1)] shadow-md hover:shadow-lg",
      subtle: "bg-[hsl(var(--brand-beacon-blue)/0.02)] border border-[hsl(var(--brand-beacon-blue)/0.1)] shadow-sm hover:shadow-md"
    }

    const iconSizeClasses = {
      sm: "w-8 h-8",
      md: "w-10 h-10",
      lg: "w-12 h-12"
    }

    const titleSizeClasses = {
      sm: "text-base",
      md: "text-lg",
      lg: "text-xl"
    }

    const descriptionSizeClasses = {
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg"
    }

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-xl transition-all duration-300 hover:scale-[1.02] group",
          sizeClasses[size],
          variantClasses[variant],
          className
        )}
        {...props}
      >
        <div className="flex items-start gap-4">
          {icon && (
            <div className={cn(
              "rounded-lg bg-gradient-to-br from-[hsl(var(--brand-beacon-red)/0.1)] to-[hsl(var(--brand-flame-orange)/0.1)] flex items-center justify-center flex-shrink-0",
              iconSizeClasses[size]
            )}>
              {icon}
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <h4 className={cn(
              "font-semibold text-foreground mb-2 group-hover:text-gradient-primary transition-all duration-300",
              titleSizeClasses[size]
            )}>
              {title}
            </h4>
            <p className={cn(
              "text-muted-foreground leading-relaxed",
              descriptionSizeClasses[size]
            )}>
              {description}
            </p>
          </div>
          
          <CheckCircle2 className={cn(
            "w-5 h-5 text-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0",
            size === "sm" && "w-4 h-4",
            size === "lg" && "w-6 h-6"
          )} />
        </div>
      </div>
    )
  }
)
FeatureHighlight.displayName = "FeatureHighlight"

export { FeatureHighlight }

