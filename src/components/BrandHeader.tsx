import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import HeaderLogo from "@/components/ui/header-logo";
import { Menu, X } from "lucide-react";

const BrandHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Smart scroll to section function that handles different routes
  const scrollToSection = (sectionId: string) => {
    console.log(`Attempting to scroll to section: ${sectionId}`);
    
    // If we're on the AI Services page, navigate to main page first
    if (location.pathname === '/ai-services') {
      navigate('/', { state: { scrollTo: sectionId } });
      setIsMobileMenuOpen(false);
      return;
    }
    
    // On the main page, scroll to section
    const element = document.getElementById(sectionId);
    if (element) {
      console.log(`Found section: ${sectionId}, scrolling...`);
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
      // Close mobile menu if open
      setIsMobileMenuOpen(false);
    } else {
      console.warn(`Section not found: ${sectionId}`);
    }
  };

  // Handle logo click - scroll to robot section or go home
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    console.log('Logo clicked, attempting to scroll to robot section...');
    
    if (location.pathname === '/ai-services') {
      navigate('/');
      return;
    }
    
    const robotSection = document.getElementById('hero-robot');
    if (robotSection) {
      console.log('Found robot section, scrolling...');
      robotSection.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    } else {
      console.warn('Robot section not found, falling back to top');
      // Fallback to top if robot section not found
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-lg">
      <nav className="container mx-auto flex h-20 items-center justify-between px-6">
        {/* Logo and Brand */}
        <button 
          onClick={handleLogoClick}
          className="flex items-center gap-3 group transition-all duration-300 hover:scale-105 cursor-pointer"
        >
          <HeaderLogo size="xl" className="transition-all duration-300 group-hover:drop-shadow-lg" />
          <span className="font-display text-xl bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] via-[hsl(var(--brand-flame-orange))] to-[hsl(var(--brand-beacon-blue))] bg-clip-text text-transparent font-semibold">
            Hearth Beacon Marketing
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6 text-sm">
          <button 
            onClick={() => scrollToSection('hero-robot')}
            className="nav-link group relative font-medium text-gray-700 hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 cursor-pointer"
          >
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] transition-all duration-300 group-hover:w-full"></span>
          </button>
          <button 
            onClick={() => scrollToSection('services')}
            className="nav-link group relative font-medium text-gray-700 hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 cursor-pointer"
          >
            Services
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] transition-all duration-300 group-hover:w-full"></span>
          </button>
          <button 
            onClick={() => scrollToSection('work')}
            className="nav-link group relative font-medium text-gray-700 hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 cursor-pointer"
          >
            Results
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-beacon-blue))] transition-all duration-300 group-hover:w-full"></span>
          </button>
          <Link 
            to="/ai-services" 
            className="nav-link group relative font-medium text-gray-700 hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300"
          >
            AI Services
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <button 
            onClick={() => scrollToSection('analyzer')}
            className="nav-link group relative font-medium text-gray-700 hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 cursor-pointer"
          >
            Website Analyzer
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] transition-all duration-300 group-hover:w-full"></span>
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="nav-link group relative font-medium text-gray-700 hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 cursor-pointer"
          >
            Contact
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] transition-all duration-300 group-hover:w-full"></span>
          </button>
        </div>

        {/* Action Buttons and User Menu */}
        <div className="flex items-center gap-3">
          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Button 
              variant="default" 
              size="sm" 
              onClick={() => scrollToSection('analyzer')}
              className="bg-gradient-to-r from-[hsl(var(--brand-beacon-blue))] to-[hsl(var(--brand-shield-blue))] hover:from-[hsl(var(--brand-beacon-blue)/0.9)] hover:to-[hsl(var(--brand-shield-blue)/0.9)] text-white transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg font-medium px-6"
            >
              Free Analysis
            </Button>
            <Button 
              variant="default" 
              size="sm" 
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] hover:from-[hsl(var(--brand-beacon-red)/0.9)] hover:to-[hsl(var(--brand-flame-orange)/0.9)] text-white transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg font-medium px-6"
            >
              Book a Call
            </Button>
          </div>
          
          {/* Medium Screen Action Buttons */}
          <div className="hidden md:flex lg:hidden items-center gap-3">
            <Button 
              variant="default" 
              size="sm" 
              onClick={() => scrollToSection('analyzer')}
              className="bg-gradient-to-r from-[hsl(var(--brand-beacon-blue))] to-[hsl(var(--brand-beacon-blue)/0.9)] hover:to-[hsl(var(--brand-shield-blue)/0.9)] text-white transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg font-medium px-4 text-xs"
            >
              Free Analysis
            </Button>
            <Button 
              variant="default" 
              size="sm" 
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] hover:from-[hsl(var(--brand-beacon-red)/0.9)] hover:to-[hsl(var(--brand-flame-orange)/0.9)] text-white transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg font-medium px-4 text-xs"
            >
              Book a Call
            </Button>
          </div>



          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white/95 backdrop-blur-md">
          <div className="container mx-auto px-4 py-6 space-y-4">
            <button 
              onClick={() => scrollToSection('hero-robot')}
              className="block w-full text-left py-3 text-lg font-medium text-gray-700 hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 cursor-pointer"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="block w-full text-left py-3 text-lg font-medium text-gray-700 hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 cursor-pointer"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('work')}
              className="block w-full text-left py-3 text-lg font-medium text-gray-700 hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 cursor-pointer"
            >
              Results
            </button>
            <Link 
              to="/ai-services" 
              className="block py-3 text-lg font-medium text-gray-700 hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              AI Services
            </Link>
            <button 
              onClick={() => scrollToSection('analyzer')}
              className="block w-full text-left py-3 text-lg font-medium text-gray-700 hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 cursor-pointer"
            >
              Website Analyzer
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left py-3 text-lg font-medium text-gray-700 hover:text-[hsl(var(--brand-beacon-red))] transition-colors duration-300 cursor-pointer"
            >
              Contact
            </button>
            
            {/* Mobile Action Buttons */}
            <div className="pt-4 space-y-4">
              <Button 
                variant="default" 
                size="lg" 
                onClick={() => scrollToSection('analyzer')}
                className="w-full bg-gradient-to-r from-[hsl(var(--brand-beacon-blue))] to-[hsl(var(--brand-shield-blue))] hover:from-[hsl(var(--brand-beacon-blue)/0.9)] hover:to-[hsl(var(--brand-shield-blue)/0.9)] text-white transition-all duration-300 shadow-md hover:shadow-lg font-medium py-3"
              >
                Free Analysis
              </Button>
              <Button 
                variant="default" 
                size="lg" 
                onClick={() => scrollToSection('contact')}
                className="w-full bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-beacon-red)/0.9)] hover:to-[hsl(var(--brand-flame-orange)/0.9)] text-white transition-all duration-300 shadow-md hover:shadow-lg font-medium py-3"
              >
                Book a Call
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default BrandHeader;
