import { cva } from "class-variance-authority"

export const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80 shadow-sm",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-sm",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80 shadow-sm",
        outline: "text-foreground border-border/50 shadow-sm",
        professional:
          "border-transparent bg-gradient-to-r from-[hsl(var(--brand-beacon-red)/0.1)] to-[hsl(var(--brand-flame-orange)/0.1)] text-[hsl(var(--brand-beacon-red))] border border-[hsl(var(--brand-beacon-red)/0.2)] shadow-sm hover:shadow-md",
        subtle:
          "border-transparent bg-[hsl(var(--brand-beacon-blue)/0.1)] text-[hsl(var(--brand-beacon-blue))] border border-[hsl(var(--brand-beacon-blue)/0.2)] shadow-sm hover:shadow-md",
        success:
          "border-transparent bg-green-100 text-green-800 border border-green-200 shadow-sm hover:shadow-md",
        warning:
          "border-transparent bg-yellow-100 text-yellow-800 border border-yellow-200 shadow-sm hover:shadow-md",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)
