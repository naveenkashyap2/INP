// src/components/Header.jsx
import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-primary">
              <span className="text-dark">Coding</span>Ninja
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-dark hover:text-primary transition-colors duration-300 font-medium">Home</a>
            <a href="#courses" className="text-dark hover:text-primary transition-colors duration-300 font-medium">Courses</a>
            <a href="#features" className="text-dark hover:text-primary transition-colors duration-300 font-medium">Features</a>
            <a href="#testimonials" className="text-dark hover:text-primary transition-colors duration-300 font-medium">Testimonials</a>
            <a href="#pricing" className="text-dark hover:text-primary transition-colors duration-300 font-medium">Pricing</a>
          </nav>
          
          <div className="hidden md:flex items-center space-x-4">
            <button className="btn btn-outline">
              Sign In
            </button>
            <button className="btn btn-primary">
              Get Started
            </button>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-dark focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a
                href="#home"
                className="block px-3 py-2 rounded-md text-base font-medium text-dark hover:bg-primary/10"
              >
                Home
              </a>
              <a
                href="#courses"
                className="block px-3 py-2 rounded-md text-base font-medium text-dark hover:bg-primary/10"
              >
                Courses
              </a>
              <a
                href="#features"
                className="block px-3 py-2 rounded-md text-base font-medium text-dark hover:bg-primary/10"
              >
                Features
              </a>
              <a
                href="#testimonials"
                className="block px-3 py-2 rounded-md text-base font-medium text-dark hover:bg-primary/10"
              >
                Testimonials
              </a>
              <a
                href="#pricing"
                className="block px-3 py-2 rounded-md text-base font-medium text-dark hover:bg-primary/10"
              >
                Pricing
              </a>
              <div className="pt-4 pb-2 flex flex-col space-y-3">
                <button className="btn btn-outline w-full">
                  Sign In
                </button>
                <button className="btn btn-primary w-full">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;