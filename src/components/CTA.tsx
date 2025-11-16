import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const CTA = () => {
  const { toast } = useToast();
  
  return (
    <section id="contact" className="container mx-auto scroll-mt-24 py-20">
      <Card className="p-8 md:p-12 text-center shadow-xl">
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] via-[hsl(var(--brand-flame-orange))] to-[hsl(var(--brand-beacon-blue))] bg-clip-text text-transparent leading-tight pb-2">
          Ready to Spark Meaningful Growth?
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
          Book a 30‑minute strategy call. We'll map opportunities and give you 3 quick wins.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button 
            variant="hero" 
            size="lg"
            onClick={() => {
              document.getElementById('analyzer')?.scrollIntoView({ behavior: "smooth", block: "start" });
              try { window.history.pushState(null, '', '#analyzer'); } catch (error) {
                console.error('Failed to update URL history:', error);
                toast({ 
                  title: "Navigation Warning", 
                  description: "Unable to update browser history, but navigation succeeded.",
                  variant: "default"
                });
              }
            }}
          >
            Get Free Analysis
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => {
              // This could be replaced with a contact form or external booking link
              window.open('mailto:hello@hearthbeacon.com?subject=Strategy Call Request', '_blank');
            }}
          >
            Book a Strategy Call
          </Button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Only 3 new client slots open this quarter.</p>
      </Card>
    </section>
  );
};

export default CTA;