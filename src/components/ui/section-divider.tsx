import * as React from "react"
import { cn } from "@/lib/utils"

interface SectionDividerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "gradient" | "simple"
  size?: "sm" | "md" | "lg"
}

const SectionDivider = React.forwardRef<HTMLDivElement, SectionDividerProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    const sizeClasses = {
      sm: "h-px",
      md: "h-0.5",
      lg: "h-1"
    }

    const variantClasses = {
      default: "bg-gradient-to-r from-transparent via-[hsl(var(--brand-beacon-blue)/0.3)] to-transparent",
      gradient: "bg-gradient-to-r from-[hsl(var(--brand-beacon-red)/0.2)] via-[hsl(var(--brand-flame-orange)/0.3)] to-[hsl(var(--brand-beacon-blue)/0.2)]",
      simple: "bg-border/50"
    }

    return (
      <div className="relative py-8">
        <div
          ref={ref}
          className={cn(
            "w-full",
            sizeClasses[size],
            variantClasses[variant],
            className
          )}
          {...props}
        />
        {variant === "default" && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-16 h-1 bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] rounded-full shadow-sm"></div>
          </div>
        )}
      </div>
    )
  }
)
SectionDivider.displayName = "SectionDivider"

export { SectionDivider }

