import HeaderLogo from "@/components/ui/header-logo";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const Footer = () => {
  const { toast } = useToast();
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-border/50 mt-16 transition-all duration-500" style={{ background: 'var(--gradient-footer)' }}>
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6 group">
              <HeaderLogo size="xxl" className="transition-all duration-300 group-hover:scale-110" />
              <span className="font-display text-xl font-semibold bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-beacon-blue))] bg-clip-text text-transparent">
                Hearth Beacon Marketing
              </span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
              Performance SEO, paid media, and conversion design for startups and SMBs. Strategy-first, outcomes-obsessed.
            </p>
            <div className="flex items-center gap-4">
              <a href="mailto:hello@hearthbeacon.com" className="flex items-center gap-2 text-muted-foreground hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300">
                <Mail className="w-4 h-4" />
                <span className="text-sm">hello@hearthbeacon.com</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Services</h3>
            <ul className="space-y-2">
              <li><button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: "smooth", block: "start" })} className="text-muted-foreground hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 text-sm text-left">Performance SEO</button></li>
              <li><button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: "smooth", block: "start" })} className="text-muted-foreground hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 text-sm text-left">Paid Media</button></li>
              <li><button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: "smooth", block: "start" })} className="text-muted-foreground hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 text-sm text-left">Conversion Design</button></li>
              <li><a href="/ai-services" className="text-muted-foreground hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 text-sm">AI Services</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-2">
              <li><button onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: "smooth", block: "start" })} className="text-muted-foreground hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 text-sm text-left">Case Studies</button></li>
              <li><button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: "smooth", block: "start" })} className="text-muted-foreground hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 text-sm text-left">Contact</button></li>
              <li><a href="/login" className="text-muted-foreground hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 text-sm">Client Portal</a></li>
              <li><button onClick={() => window.open('mailto:careers@hearthbeacon.com?subject=Career Inquiry', '_blank')} className="text-muted-foreground hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 text-sm text-left">Careers</button></li>
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 pt-8 border-t border-border/30">
          <div className="text-center">
            <h3 className="font-display text-2xl font-bold mb-4 text-gradient-primary">
              Ready to ignite your growth?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join the companies that trust us to deliver measurable results. Let's discuss your growth strategy.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                variant="hero" 
                size="lg" 
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: "smooth", block: "start" });
                  try { window.history.pushState(null, '', '#contact'); } catch (error) {
                    console.error('Failed to update URL history:', error);
                    toast({ 
                      title: "Navigation Warning", 
                      description: "Unable to update browser history, but navigation succeeded.",
                      variant: "default"
                    });
                  }
                }}
                className="bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] hover:from-[hsl(var(--brand-beacon-red)/0.9)] hover:to-[hsl(var(--brand-flame-orange)/0.9)] text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105"
              >
                Book a Strategy Call
              </Button>
              <Button 
                variant="outline" 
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
                className="border-[hsl(var(--brand-beacon-blue))] text-[hsl(var(--brand-beacon-blue))] hover:bg-[hsl(var(--brand-beacon-blue))] hover:text-white transition-all duration-500"
              >
                Free Website Analysis
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-border/30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} Hearth Beacon Marketing. All rights reserved.
              </p>
              <div className="hidden md:flex items-center gap-4 text-sm">
                <button onClick={() => window.open('mailto:legal@hearthbeacon.com?subject=Privacy Policy Inquiry', '_blank')} className="text-muted-foreground hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 text-left">Privacy Policy</button>
                <button onClick={() => window.open('mailto:legal@hearthbeacon.com?subject=Terms of Service Inquiry', '_blank')} className="text-muted-foreground hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 text-left">Terms of Service</button>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Social Links */}
              <div className="flex items-center gap-3">
                <button onClick={() => window.open('https://linkedin.com/company/hearthbeacon', '_blank')} className="w-8 h-8 rounded-full bg-gradient-to-r from-[hsl(var(--brand-beacon-red)/0.1)] to-[hsl(var(--brand-flame-orange)/0.1)] flex items-center justify-center hover:from-[hsl(var(--brand-beacon-red)/0.2)] hover:to-[hsl(var(--brand-flame-orange)/0.2)] transition-all duration-300">
                  <Linkedin className="w-4 h-4 text-[hsl(var(--brand-beacon-red))]" />
                </button>
                <button onClick={() => window.open('https://twitter.com/hearthbeacon', '_blank')} className="w-8 h-8 rounded-full bg-gradient-to-r from-[hsl(var(--brand-beacon-blue)/0.1)] to-[hsl(var(--brand-shield-blue)/0.1)] flex items-center justify-center hover:from-[hsl(var(--brand-beacon-blue)/0.2)] hover:to-[hsl(var(--brand-shield-blue)/0.2)] transition-all duration-300">
                  <Twitter className="w-4 h-4 text-[hsl(var(--brand-beacon-blue))]" />
                </button>
                <button onClick={() => window.open('https://facebook.com/hearthbeacon', '_blank')} className="w-8 h-8 rounded-full bg-gradient-to-r from-[hsl(var(--brand-purple)/0.1)] to-[hsl(var(--brand-rose)/0.1)] flex items-center justify-center hover:from-[hsl(var(--brand-purple)/0.2)] hover:to-[hsl(var(--brand-rose)/0.2)] transition-all duration-300">
                  <Facebook className="w-4 h-4 text-[hsl(var(--brand-purple))]" />
                </button>
              </div>
              
              {/* Scroll to Top Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={scrollToTop}
                className="w-8 h-8 p-0 rounded-full bg-gradient-to-r from-[hsl(var(--brand-beacon-red)/0.1)] to-[hsl(var(--brand-flame-orange)/0.1)] hover:from-[hsl(var(--brand-beacon-red)/0.2)] hover:to-[hsl(var(--brand-flame-orange)/0.2)] transition-all duration-300"
              >
                <ArrowUp className="w-4 h-4 text-[hsl(var(--brand-beacon-red))]" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
