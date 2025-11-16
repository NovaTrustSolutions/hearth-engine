import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/ui/spotlight-card";

const services = [
  {
    title: "Performance SEO and GEO",
    desc: "Technical foundations, search intent mapping, and content engines that compound.",
    tags: ["Technical", "Content", "Links"],
  },
  {
    title: "Paid Media",
    desc: "Full-funnel acquisition across Google, Meta, and LinkedIn with creative that converts.",
    tags: ["Search", "Social", "Creative"],
  },
  {
    title: "Conversion Design",
    desc: "Landing pages and onboarding that turn traffic into revenue with experiments that learn fast.",
    tags: ["CRO", "UX", "Experimentation"],
  },
  {
    title: "AI Custom App Development",
    desc: "Custom AI-powered applications and marketing automation tools that scale your business operations.",
    tags: ["AI", "Development", "Automation"],
  },
];

const Services = () => {
  return (
    <section id="services" className="container mx-auto scroll-mt-24 py-12 sm:py-16 md:py-20 px-4 sm:px-6">
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] via-[hsl(var(--brand-flame-orange))] to-[hsl(var(--brand-beacon-blue))] bg-clip-text text-transparent leading-tight pb-2 px-2">
          What We Do
        </h2>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
          Senior operators. Strategy first. Execution that ships.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
        {services.map((s) => (
          <GlowCard key={s.title} className="p-5 sm:p-6 flex-1 min-w-[280px] max-w-full sm:max-w-[320px] touch-manipulation">
            <h3 className="text-lg sm:text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground">{s.desc}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.tags.map((t) => (
                <Badge key={t} variant="secondary" className="text-xs sm:text-sm">{t}</Badge>
              ))}
            </div>
          </GlowCard>
        ))}
      </div>
    </section>
  );
};

export default Services;