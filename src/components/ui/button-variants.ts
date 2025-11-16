import { cva } from "class-variance-authority"

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-md hover:shadow-lg",
        outline:
          "border-2 border-input bg-background hover:bg-accent hover:text-accent-foreground shadow-sm hover:shadow-md",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-md hover:shadow-lg",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        hero:
          "bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--brand-rose))] text-primary-foreground shadow-lg hover:shadow-xl hover:scale-105",
        glow:
          "bg-transparent border border-primary/30 text-foreground hover:bg-primary/10 hover:text-foreground shadow-md hover:shadow-lg",
        professional:
          "bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 border-0",
        subtle:
          "bg-[hsl(var(--brand-beacon-blue)/0.1)] text-[hsl(var(--brand-beacon-blue))] hover:bg-[hsl(var(--brand-beacon-blue)/0.15)] border border-[hsl(var(--brand-beacon-blue)/0.2)] shadow-sm hover:shadow-md",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-lg px-8",
        xl: "h-12 rounded-lg px-10 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
