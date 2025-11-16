import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import BrandHeader from "@/components/BrandHeader";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WebsiteAnalyzer from "@/components/Analyzer/WebsiteAnalyzer";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";
import { AccessibilityEnhancer } from "@/components/AccessibilityEnhancer";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { FloatingBackToTop } from "@/components/ui/enhanced-back-to-top";
import { ContactFAB } from "@/components/ui/enhanced-floating-action-button";
import PerformanceOptimizer from "@/components/PerformanceOptimizer";
import { Button } from "@/components/ui/button";

const Index = () => {
  const location = useLocation();

  // Handle scrolling to section when navigating back from other pages
  useEffect(() => {
    if (location.state?.scrollTo) {
      const sectionId = location.state.scrollTo;
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100); // Small delay to ensure page is rendered
      
      // Clear the state to prevent re-scrolling on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--brand-beacon-red)/0.1)] via-[hsl(var(--brand-flame-orange)/0.1)] to-[hsl(var(--brand-beacon-blue)/0.1)] text-foreground">
      {/* SEO Meta Tags */}
      <SEO
        title="Hearth Beacon - Ignite Measurable Growth"
        description="Hearth Beacon is a growth-focused marketing agency specializing in AI-powered strategies, SEO, and performance marketing to deliver measurable results."
        keywords="marketing agency, AI marketing, SEO, performance marketing, digital growth, measurable growth, Hearth Beacon"
        image="/og-image.jpg"
        url="https://www.hearthbeacon.com"
      />

      {/* Header */}
      <BrandHeader />

      {/* Scroll Progress Indicator */}
      <ScrollProgress showPercentage color="brand" />


      <main>
        <Hero />
        <Services />
        <WebsiteAnalyzer />
        <Testimonials />
        <CTA />
      </main>
      
      <Footer />

      {/* Enhanced Floating Action Button */}
      <ContactFAB />

      {/* Enhanced Back to Top Button */}
      <FloatingBackToTop />



      {/* Performance Monitor */}
      <PerformanceMonitor />

      {/* Accessibility Enhancer */}
      <AccessibilityEnhancer />

      {/* Performance Optimizer */}
      <PerformanceOptimizer />

    </div>
  );
};

export default Index;