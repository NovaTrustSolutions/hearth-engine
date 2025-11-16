import heroImg from "@/assets/optimized/hero-hearth-beacon.jpg";
import heroLogoPng from "@/assets/optimized/generated-image.png";
import heroLogoWebp from "@/assets/optimized/generated-image.webp";
import heroLogoAvif from "@/assets/optimized/generated-image.avif";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, TrendingUp, Target } from "lucide-react";
import { InteractiveRobotSpline } from "@/components/ui/interactive-3d-robot";
import { GlowCard } from "@/components/ui/spotlight-card";
import ResponsiveImage from "@/components/ui/responsive-image";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";

const Hero = () => {
  const { toast } = useToast();
  const ROBOT_SCENE_URL = "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";


  return (
    <section id="hero-robot" className="relative overflow-hidden min-h-[85vh] sm:min-h-[80vh] flex items-center">
      {/* Background Image */}
      <ResponsiveImage 
        src={heroImg} 
        alt="Warm ember gradient with beacon glow marketing background" 
        className="absolute inset-0 h-full w-full object-cover" 
        loading="eager" 
        decoding="async" 
        sizes="100vw" 
      
       />
      
      {/* Enhanced Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--brand-beacon-red)/0.85)] via-[hsl(var(--brand-flame-orange)/0.75)] to-[hsl(var(--brand-beacon-blue)/0.65)] gradient-animate" aria-hidden
       />
      <div className="absolute inset-0" style={{ background: 'var(--gradient-hero-to-header)' }} aria-hidden
       />

      {/* 3D Robot Background */}
      <div className="absolute inset-0 z-0">
        <InteractiveRobotSpline
          scene={ROBOT_SCENE_URL}
          className="w-full h-full opacity-30 sm:opacity-40" 
        
       />
      </div>

      {/* Floating Elements - Hidden on small screens for better performance */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10 hidden sm:block">
        <div className="absolute top-20 left-10 w-2 h-2 bg-white/20 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-white/30 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-20 w-1.5 h-1.5 bg-white/25 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-10 w-1 h-1 bg-white/20 rounded-full animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Main Content */}
      <div className="relative container mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28 z-20">
        <div className="mx-auto max-w-5xl text-center">
          {/* Enhanced Header Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
            <Sparkles className="w-4 h-4 text-white" 
       />
            <span className="text-sm font-medium text-white">Growth-Focused Marketing Agency</span>
          </div>

          {/* Hero Logo */}
          <div className="flex justify-center mb-6 sm:mb-8 md:mb-12">
            <div className="relative">
              <div className="w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 relative bg-transparent">
                <ResponsiveImage
                  src={heroLogoPng}
                  webpSrc={heroLogoWebp}
                  avifSrc={heroLogoAvif}
                  alt="HearthBeacon 3D Logo"
                  className="w-full h-full object-contain"
                  sizes="(min-width:1280px) 24rem, (min-width:1024px) 20rem, (min-width:768px) 16rem, 8rem"

       />
              </div>
            </div>
          </div>

          {/* Enhanced Main Heading */}
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl leading-tight bg-gradient-to-r from-white via-gray-50 to-gray-100 bg-clip-text text-transparent font-bold drop-shadow-2xl mb-4 sm:mb-6 md:mb-8 pb-2 px-2">
            Hearth Beacon Marketing Agency
            <span className="block text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl mt-2 sm:mt-3 md:mt-4 bg-gradient-to-r from-white to-[hsl(var(--brand-flame-orange))] bg-clip-text text-transparent font-semibold drop-shadow-xl pb-1">
              — Ignite Measurable Growth
            </span>
          </h1>

          {/* Enhanced Description */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-50 drop-shadow-xl font-medium max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8 md:mb-12 px-4">
            Performance SEO, paid media, and conversion design for startups and SMBs.
            <span className="text-white font-semibold"> Strategy-first, outcomes-obsessed.</span>
          </p>

          {/* Enhanced Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="flex items-center gap-3 text-white/90">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" 
       />
              </div>
              <span className="text-sm font-medium">Data-Driven Results</span>
            </div>
            <div className="flex items-center gap-3 text-white/90">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Target className="w-4 h-4 text-white" 
       />
              </div>
              <span className="text-sm font-medium">Strategic Focus</span>
            </div>
            <div className="flex items-center gap-3 text-white/90">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" 
       />
              </div>
              <span className="text-sm font-medium">Proven Methods</span>
            </div>
          </div>

          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-8 sm:mb-10 px-4">
            <Button 
              variant="hero" 
              size="xl" 
              asChild 
              className="group w-full sm:w-auto bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] hover:from-[hsl(var(--brand-beacon-red)/0.9)] hover:to-[hsl(var(--brand-flame-orange)/0.9)] text-white font-semibold shadow-2xl hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)] transition-all duration-500 hover:scale-105 px-8 sm:px-10 py-6 sm:py-7 text-lg sm:text-xl min-h-[56px]"
            >
              <a 
                href="#analyzer" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('analyzer')?.scrollIntoView({ behavior: "smooth", block: "start" });
                  try { window.history.pushState(null, '', '#analyzer'); } catch (error) {
                    console.error('Failed to update URL history:', error);
                    toast({ 
                      title: "Navigation Warning", 
                      description: "Unable to update browser history, but navigation succeeded.",
                      variant: "default"
                    });
                  }
                  window.dispatchEvent(new CustomEvent('hb:start-analyzer', { detail: { url: window.location.origin } }));
                }}
                className="flex items-center justify-center gap-2 sm:gap-3 w-full"
              >
                <span>Run Free Website Analyzer</span>
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform duration-300" 
       />
              </a>
            </Button>
            
            <Button 
              variant="outline" 
              size="xl" 
              onClick={() => {
                document.getElementById('services')?.scrollIntoView({ behavior: "smooth", block: "start" });
                try { window.history.pushState(null, '', '#services'); } catch (error) {
                  console.error('Failed to update URL history:', error);
                  toast({ 
                    title: "Navigation Warning", 
                    description: "Unable to update browser history, but navigation succeeded.",
                    variant: "default"
                  });
                }
              }}
              className="w-full sm:w-auto border-2 border-[hsl(var(--brand-beacon-blue))] text-[hsl(var(--brand-beacon-blue))] hover:bg-[hsl(var(--brand-beacon-blue)/0.1)] hover:border-[hsl(var(--brand-beacon-blue)/0.8)] backdrop-blur-sm transition-all duration-500 hover:scale-105 px-8 sm:px-10 py-6 sm:py-7 text-lg sm:text-xl shadow-xl hover:shadow-2xl font-semibold bg-white/90 hover:bg-white flex items-center justify-center gap-2 sm:gap-3 min-h-[56px]"
            >
              <span>See How We Work</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" 
       />
            </Button>
          </div>

          {/* Enhanced Urgency Message with Glowing Borders */}
          <div className="mb-6 sm:mb-8 px-4">
            <GlowCard
              glowColor="green"
              customSize={true}
              className="w-auto h-auto bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-300 hover:to-lime-400 text-white font-bold shadow-2xl hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] transition-all duration-500 hover:scale-105 sm:hover:scale-110 px-4 sm:px-6 md:px-10 py-4 sm:py-6 md:py-8 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl border-2 sm:border-4 border-white/30 backdrop-blur-sm relative overflow-hidden"
            >
              {/* Animated background pattern */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(255,255,255,0.1)_50%,transparent_100%)] animate-spin" style={{animationDuration: '8s'}}></div>
              
              <a 
                href="#analyzer" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('analyzer')?.scrollIntoView({ behavior: "smooth", block: "start" });
                  try { window.history.pushState(null, '', '#analyzer'); } catch (error) {
                    console.error('Failed to update URL history:', error);
                    toast({ 
                      title: "Navigation Warning", 
                      description: "Unable to update browser history, but navigation succeeded.",
                      variant: "default"
                    });
                  }
                  window.dispatchEvent(new CustomEvent('hb:start-analyzer', { detail: { url: window.location.origin } }));
                }}
                className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 relative z-10 w-full"
              >
                <div className="flex items-center gap-2 sm:gap-4 flex-wrap justify-center">
                  <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-white animate-ping shadow-lg"></div>
                  <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black tracking-wide text-center">
                    <span className="text-blue-300 drop-shadow-2xl" style={{textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000'}}>12 FREE AUDITS THIS MONTH</span> —
                    <span className="text-blue-200 drop-shadow-2xl font-black" style={{textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000'}}> ONLY 3 SPOTS LEFT!</span>
                  </span>
                  <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-white animate-ping shadow-lg" style={{animationDelay: '1s'}}></div>
                </div>
              </a>
            </GlowCard>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-8 border-t border-white/20">
            <p className="text-white/70 text-sm mb-4">Trusted by growth teams at:</p>
            <div className="flex items-center justify-center gap-8 opacity-60">
              <div className="text-white/50 text-sm font-medium">Nimbus SaaS</div>
              <div className="w-1 h-1 bg-white/30 rounded-full"></div>
              <div className="text-white/50 text-sm font-medium">Finch Analytics</div>
              <div className="w-1 h-1 bg-white/30 rounded-full"></div>
              <div className="text-white/50 text-sm font-medium">Harbor Health</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
