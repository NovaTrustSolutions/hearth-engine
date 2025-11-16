import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, TrendingUp, Target, Users } from "lucide-react";
import { StatsCard } from "@/components/ui/stats-card";

const testimonials = [
  {
    quote: "Scaled qualified demo requests by 142% in 90 days while reducing CAC by 23%. Their strategic approach to paid media transformed our acquisition funnel.",
    name: "Maya Chen",
    role: "VP Growth, Nimbus SaaS",
    company: "Nimbus SaaS",
    rating: 5,
    results: ["142% increase in demo requests", "23% reduction in CAC", "90-day timeline"]
  },
  {
    quote: "Their landing page redesign lifted conversion 38% week one. Senior team that gets outcomes and communicates clearly throughout the process.",
    name: "David Ortiz",
    role: "Founder, Finch Analytics",
    company: "Finch Analytics",
    rating: 5,
    results: ["38% conversion lift", "Week one results", "Clear communication"]
  },
  {
    quote: "Finally a partner who owns the number. Clear strategy, crisp execution, real impact. They've become an extension of our growth team.",
    name: "Aisha Patel",
    role: "COO, Harbor Health",
    company: "Harbor Health",
    rating: 5,
    results: ["Ownership of results", "Strategic clarity", "Team integration"]
  },
];

const Testimonials = () => {
  return (
    <section id="work" className="container mx-auto scroll-mt-24 py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Enhanced Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-[hsl(var(--brand-beacon-blue)/0.1)] to-[hsl(var(--brand-shield-blue)/0.1)] border border-[hsl(var(--brand-beacon-blue)/0.2)] mb-4 sm:mb-6">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[hsl(var(--brand-beacon-blue))] to-[hsl(var(--brand-shield-blue))]"></div>
            <span className="text-xs sm:text-sm font-medium text-[hsl(var(--brand-beacon-blue))]">Client Success</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] via-[hsl(var(--brand-flame-orange))] to-[hsl(var(--brand-beacon-blue))] bg-clip-text text-transparent leading-tight pb-2 px-2">
            Results Clients Talk About
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
            Social proof that builds trust and reduces friction. Real results from real partnerships.
          </p>
        </div>

        {/* Enhanced Testimonials Grid */}
        <div className="grid-professional">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.name}
              className="card-professional group p-6 sm:p-8 hover:scale-[1.01] sm:hover:scale-[1.02] transition-all duration-500 relative overflow-hidden touch-manipulation"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                <Quote className="w-12 h-12 sm:w-16 sm:h-16 text-[hsl(var(--brand-beacon-blue))]" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4 sm:mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-4 h-4 sm:w-5 sm:h-5 fill-[hsl(var(--brand-flame-orange))] text-[hsl(var(--brand-flame-orange))]" 
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-base sm:text-lg leading-relaxed text-foreground mb-4 sm:mb-6 relative z-10">
                "{testimonial.quote}"
              </blockquote>

              {/* Results */}
              <div className="space-y-2 mb-4 sm:mb-6">
                {testimonial.results.map((result) => (
                  <div key={result} className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[hsl(var(--brand-beacon-blue))] to-[hsl(var(--brand-shield-blue))]"></div>
                    <span className="text-muted-foreground font-medium">{result}</span>
                  </div>
                ))}
              </div>

              {/* Author */}
              <div className="border-t border-border/20 pt-4 sm:pt-6">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] flex items-center justify-center text-white font-bold text-base sm:text-lg shrink-0">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-sm sm:text-base text-foreground">{testimonial.name}</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">{testimonial.role}</div>
                    <div className="text-xs text-[hsl(var(--brand-beacon-blue))] font-medium">{testimonial.company}</div>
                  </div>
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--brand-beacon-blue)/0.02)] to-[hsl(var(--brand-shield-blue)/0.02)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
            </Card>
          ))}
        </div>

        {/* Enhanced Stats Section */}
        <div className="mt-16 sm:mt-20">
          <div className="text-center mb-8 sm:mb-12 px-4">
            <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-gradient-primary">
              Impact by the numbers
            </h3>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Quantified results that demonstrate our commitment to measurable growth
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 px-4">
            <StatsCard
              title="Average conversion increase"
              value="142%"
              change={{ value: 42, type: "increase" }}
              icon={<TrendingUp className="w-5 h-5 text-[hsl(var(--brand-beacon-red))]" />}
              variant="highlight"
            />
            <StatsCard
              title="Days to see results"
              value="90"
              icon={<Target className="w-5 h-5 text-[hsl(var(--brand-beacon-blue))]" />}
              variant="default"
            />
            <StatsCard
              title="Client satisfaction rating"
              value="5.0"
              icon={<Users className="w-5 h-5 text-[hsl(var(--brand-flame-orange))]" />}
              variant="subtle"
            />
          </div>
        </div>

        {/* Enhanced CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-[hsl(var(--brand-beacon-blue)/0.1)] to-[hsl(var(--brand-shield-blue)/0.1)] border border-[hsl(var(--brand-beacon-blue)/0.2)]">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[hsl(var(--brand-beacon-blue))] to-[hsl(var(--brand-shield-blue))] animate-pulse"></div>
            <span className="text-sm font-medium text-[hsl(var(--brand-beacon-blue))]">
              Join our success stories. Let's discuss your growth goals.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;