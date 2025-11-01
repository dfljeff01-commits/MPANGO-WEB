import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

// Smooth scroll function with offset for fixed navbar
const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    const navbarHeight = 80; // Approximate navbar height
    const elementPosition = element.offsetTop - navbarHeight;
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  }
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-border/50 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">MPANGO</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection('home')} 
                className="text-foreground hover:text-primary transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('solutions')} 
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Solutions
              </button>
              <button 
                onClick={() => scrollToSection('features')} 
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')} 
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Success Stories
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Contact
              </button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
            <Button size="sm" className="gradient-primary text-white border-0 hover:opacity-90">
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/90 backdrop-blur-md border-b">
            <button
              onClick={() => {
                scrollToSection('home');
                setIsOpen(false);
              }}
              className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary w-full text-left"
            >
              Home
            </button>
            <button
              onClick={() => {
                scrollToSection('solutions');
                setIsOpen(false);
              }}
              className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary w-full text-left"
            >
              Solutions
            </button>
            <button
              onClick={() => {
                scrollToSection('features');
                setIsOpen(false);
              }}
              className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary w-full text-left"
            >
              Features
            </button>
            <button
              onClick={() => {
                scrollToSection('testimonials');
                setIsOpen(false);
              }}
              className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary w-full text-left"
            >
              Success Stories
            </button>
            <button
              onClick={() => {
                scrollToSection('contact');
                setIsOpen(false);
              }}
              className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary w-full text-left"
            >
              Contact
            </button>
            <div className="px-3 py-2 space-y-2">
              <Button variant="ghost" size="sm" className="w-full">
                Sign In
              </Button>
              <Button size="sm" className="w-full gradient-primary text-white border-0">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};