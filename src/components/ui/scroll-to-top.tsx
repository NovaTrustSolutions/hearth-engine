import * as React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface ScrollToTopProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "floating" | "minimal"
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left"
  threshold?: number
}

const ScrollToTop = React.forwardRef<HTMLDivElement, ScrollToTopProps>(
  ({ className, variant = "default", position = "bottom-right", threshold = 300, ...props }, ref) => {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
      const handleScroll = () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop
        setIsVisible(scrollTop > threshold)
      }

      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }, [threshold])

    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }

    const positionClasses = {
      'bottom-right': 'bottom-6 right-6',
      'bottom-left': 'bottom-6 left-6',
      'top-right': 'top-6 right-6',
      'top-left': 'top-6 left-6'
    }

    const variantClasses = {
      default: "bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] text-white shadow-lg hover:shadow-xl",
      floating: "bg-white/90 backdrop-blur-sm border border-border/50 text-foreground shadow-lg hover:shadow-xl",
      minimal: "bg-[hsl(var(--brand-beacon-blue))] text-white shadow-md hover:shadow-lg"
    }

    if (!isVisible) return null

    return (
      <div
        ref={ref}
        className={cn(
          "fixed z-50 transition-all duration-300",
          positionClasses[position],
          className
        )}
        {...props}
      >
        <Button
          onClick={scrollToTop}
          size="sm"
          className={cn(
            "w-12 h-12 rounded-full transition-all duration-300 hover:scale-110",
            variantClasses[variant]
          )}
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      </div>
    )
  }
)
ScrollToTop.displayName = "ScrollToTop"

export { ScrollToTop }
















