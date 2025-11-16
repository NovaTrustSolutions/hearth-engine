import * as React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowUp, MessageCircle, Phone, X, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface FloatingActionButtonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "minimal" | "extended"
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left"
  actions?: Array<{
    icon: React.ReactNode
    label: string
    onClick: () => void
    variant?: "default" | "primary" | "secondary"
  }>
}

const FloatingActionButton = React.forwardRef<HTMLDivElement, FloatingActionButtonProps>(
  ({ className, variant = "default", position = "bottom-right", actions = [], ...props }, ref) => {
    const [isOpen, setIsOpen] = useState(false)
    const [isVisible, setIsVisible] = useState(true)

    useEffect(() => {
      const handleScroll = () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop
        setIsVisible(scrollTop > 300)
      }

      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const positionClasses = {
      'bottom-right': 'bottom-6 right-6',
      'bottom-left': 'bottom-6 left-6',
      'top-right': 'top-6 right-6',
      'top-left': 'top-6 left-6'
    }

    const defaultActions = [
      {
        icon: <MessageCircle className="w-5 h-5" />,
        label: "Contact Us",
        onClick: () => {
          document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })
        },
        variant: "primary" as const
      },
      {
        icon: <Phone className="w-5 h-5" />,
        label: "Call Now",
        onClick: () => {
          window.open('tel:+15551234567', '_blank')
        },
        variant: "secondary" as const
      }
    ]

    const allActions = actions.length > 0 ? actions : defaultActions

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
        {/* Action Buttons */}
        <div className={cn(
          "flex flex-col gap-3 transition-all duration-300",
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        )}>
          {allActions.map((action, index) => (
            <Button
              key={action.label}
              variant={action.variant === "primary" ? "hero" : "outline"}
              size="sm"
              onClick={action.onClick}
              className={cn(
                "w-12 h-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300",
                action.variant === "primary" && "bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] text-white",
                action.variant === "secondary" && "border-[hsl(var(--brand-beacon-blue))] text-[hsl(var(--brand-beacon-blue))] hover:bg-[hsl(var(--brand-beacon-blue))] hover:text-white"
              )}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {action.icon}
            </Button>
          ))}
        </div>

        {/* Main FAB */}
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "w-14 h-14 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300",
            isOpen 
              ? "bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] text-white" 
              : "bg-gradient-to-r from-[hsl(var(--brand-beacon-blue))] to-[hsl(var(--brand-shield-blue))] text-white"
          )}
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <ChevronUp className="w-6 h-6" />
          )}
        </Button>

        {/* Tooltip */}
        {variant === "extended" && (
          <Card className="absolute bottom-16 right-0 p-3 shadow-lg border border-border/50 bg-background/95 backdrop-blur-sm">
            <p className="text-sm font-medium text-foreground whitespace-nowrap">
              Quick Actions
            </p>
          </Card>
        )}
      </div>
    )
  }
)
FloatingActionButton.displayName = "FloatingActionButton"

export { FloatingActionButton }













