import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

// Enhanced skeleton with pulse animation
const AnimatedSkeleton = ({ className, ...props }: React.ComponentProps<typeof Skeleton>) => (
  <Skeleton 
    className={cn("animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200", className)} 
    {...props} 
  />
);

export const HeroSkeleton = () => (
  <div className="container mx-auto px-4 py-20">
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Main title skeleton */}
      <div className="space-y-4">
        <AnimatedSkeleton className="h-16 w-3/4 mx-auto rounded-lg" />
        <AnimatedSkeleton className="h-8 w-1/2 mx-auto rounded-lg" />
      </div>
      
      {/* Logo skeleton with shimmer effect */}
      <div className="flex justify-center">
        <div className="relative">
          <AnimatedSkeleton className="w-96 h-96 rounded-2xl" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </div>
      </div>
      
      {/* CTA buttons skeleton */}
      <div className="flex justify-center gap-4">
        <AnimatedSkeleton className="h-12 w-32 rounded-lg" />
        <AnimatedSkeleton className="h-12 w-32 rounded-lg" />
      </div>
    </div>
  </div>
);

export const ServicesSkeleton = () => (
  <div className="container mx-auto px-4 py-16">
    <div className="text-center mb-8">
      <AnimatedSkeleton className="h-8 w-48 mx-auto mb-4 rounded-lg" />
      <AnimatedSkeleton className="h-4 w-96 mx-auto rounded-lg" />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="p-6 border rounded-lg hover:shadow-md transition-shadow">
          <AnimatedSkeleton className="h-6 w-3/4 mb-4 rounded" />
          <AnimatedSkeleton className="h-4 w-full mb-2 rounded" />
          <AnimatedSkeleton className="h-4 w-2/3 mb-4 rounded" />
          <div className="flex gap-2">
            <AnimatedSkeleton className="h-6 w-16 rounded-full" />
            <AnimatedSkeleton className="h-6 w-20 rounded-full" />
            <AnimatedSkeleton className="h-6 w-14 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const TestimonialsSkeleton = () => (
  <div className="container mx-auto px-4 py-16">
    <div className="text-center mb-16">
      <AnimatedSkeleton className="h-12 w-64 mx-auto mb-6 rounded-lg" />
      <AnimatedSkeleton className="h-6 w-96 mx-auto rounded-lg" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3].map((i) => (
        <div key={i} className="p-8 border rounded-2xl hover:shadow-lg transition-shadow">
          {/* Rating skeleton */}
          <div className="flex gap-1 mb-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <AnimatedSkeleton key={star} className="w-5 h-5 rounded" />
            ))}
          </div>
          
          {/* Quote skeleton */}
          <AnimatedSkeleton className="h-6 w-full mb-4 rounded" />
          <AnimatedSkeleton className="h-4 w-3/4 mb-2 rounded" />
          <AnimatedSkeleton className="h-4 w-1/2 mb-6 rounded" />
          
          {/* Results skeleton */}
          <div className="space-y-2 mb-6">
            <AnimatedSkeleton className="h-3 w-32 rounded" />
            <AnimatedSkeleton className="h-3 w-28 rounded" />
          </div>
          
          {/* Author skeleton */}
          <div className="flex items-center gap-4">
            <AnimatedSkeleton className="w-12 h-12 rounded-full" />
            <div className="flex-1">
              <AnimatedSkeleton className="h-4 w-24 mb-2 rounded" />
              <AnimatedSkeleton className="h-3 w-32 rounded" />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const ProcessSectionSkeleton = () => (
  <div className="container mx-auto px-4 py-16">
    <div className="text-center mb-16">
      <AnimatedSkeleton className="h-12 w-80 mx-auto mb-6 rounded-lg" />
      <AnimatedSkeleton className="h-6 w-96 mx-auto rounded-lg" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[1, 2, 3].map((i) => (
        <div key={i} className="text-center">
          <div className="relative mb-6">
            <AnimatedSkeleton className="w-20 h-20 rounded-full mx-auto" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer rounded-full" />
          </div>
          <AnimatedSkeleton className="h-6 w-32 mx-auto mb-4 rounded" />
          <AnimatedSkeleton className="h-4 w-full mb-2 rounded" />
          <AnimatedSkeleton className="h-4 w-2/3 mx-auto rounded" />
        </div>
      ))}
    </div>
  </div>
);

export const WebsiteAnalyzerSkeleton = () => (
  <div className="container mx-auto px-4 py-16">
    <div className="text-center mb-16">
      <AnimatedSkeleton className="h-12 w-80 mx-auto mb-6 rounded-lg" />
      <AnimatedSkeleton className="h-6 w-96 mx-auto rounded-lg" />
    </div>
    
    {/* Input form skeleton */}
    <div className="max-w-2xl mx-auto mb-12">
      <div className="flex gap-4">
        <AnimatedSkeleton className="flex-1 h-12 rounded-lg" />
        <AnimatedSkeleton className="h-12 w-32 rounded-lg" />
      </div>
    </div>
    
    {/* Results skeleton */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="p-6 border rounded-lg">
          <div className="flex items-center gap-3 mb-4">
            <AnimatedSkeleton className="w-8 h-8 rounded-full" />
            <AnimatedSkeleton className="h-5 w-24 rounded" />
          </div>
          <AnimatedSkeleton className="h-4 w-full mb-2 rounded" />
          <AnimatedSkeleton className="h-4 w-3/4 rounded" />
          <div className="mt-4">
            <AnimatedSkeleton className="h-3 w-16 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const CTASkeleton = () => (
  <div className="container mx-auto px-4 py-16">
    <div className="max-w-2xl mx-auto text-center">
      <AnimatedSkeleton className="h-12 w-96 mx-auto mb-6 rounded-lg" />
      <AnimatedSkeleton className="h-6 w-full mb-8 rounded-lg" />
      <div className="flex justify-center gap-4">
        <AnimatedSkeleton className="h-12 w-40 rounded-lg" />
        <AnimatedSkeleton className="h-12 w-40 rounded-lg" />
      </div>
    </div>
  </div>
);

export const PageSkeleton = () => (
  <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--brand-beacon-red)/0.1)] via-[hsl(var(--brand-flame-orange)/0.1)] to-[hsl(var(--brand-beacon-blue)/0.1)]">
    <HeroSkeleton />
    <ServicesSkeleton />
    <ProcessSectionSkeleton />
    <TestimonialsSkeleton />
    <WebsiteAnalyzerSkeleton />
    <CTASkeleton />
  </div>
);

// Add shimmer animation to CSS
const shimmerStyles = `
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
  
  .animate-shimmer {
    animation: shimmer 2s infinite;
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = shimmerStyles;
  document.head.appendChild(style);
}
