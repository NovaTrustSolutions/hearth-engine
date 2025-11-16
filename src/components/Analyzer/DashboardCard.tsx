import { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "gradient" | "glass" | "elevated";
  interactive?: boolean;
}

export const DashboardCard = ({ 
  children, 
  className = "", 
  variant = "default",
  interactive = false 
}: DashboardCardProps) => {
  const variants = {
    default: "bg-card border border-border/50",
    gradient: "bg-gradient-to-br from-card via-card to-accent/5 border border-border/30",
    glass: "bg-card/80 backdrop-blur-sm border border-border/30 shadow-lg",
    elevated: "bg-card border border-border/50 shadow-elevated"
  };

  const interactiveClasses = interactive 
    ? "transition-all duration-300 hover:scale-[1.02] hover:shadow-glow cursor-pointer" 
    : "";

  return (
    <Card className={cn(
      "rounded-2xl p-6 transition-all duration-200",
      variants[variant],
      interactiveClasses,
      className
    )}>
      {children}
    </Card>
  );
};

export default DashboardCard;