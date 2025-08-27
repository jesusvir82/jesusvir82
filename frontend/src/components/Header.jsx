import React, { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X, Phone, Mail } from 'lucide-react';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900">repeon</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#ana-sehife" className="text-gray-700 hover:text-blue-600 transition-colors">Ana Səhifə</a>
            <a href="#xidmetler" className="text-gray-700 hover:text-blue-600 transition-colors">Xidmətlər</a>
            <a href="#qiymetler" className="text-gray-700 hover:text-blue-600 transition-colors">Qiymətlər</a>
            <a href="#haqqimizda" className="text-gray-700 hover:text-blue-600 transition-colors">Haqqımızda</a>
            <a href="#elaqe" className="text-gray-700 hover:text-blue-600 transition-colors">Əlaqə</a>
          </nav>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Phone className="h-4 w-4" />
              <span>+994705225000</span>
            </div>
            <Button 
              className="bg-blue-600 hover:bg-blue-700 text-white"
              onClick={() => {
                const contactSection = document.getElementById('elaqe');
                contactSection?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Randevu Al
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={toggleMenu}
            aria-label="Menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <a href="#ana-sehife" className="text-gray-700 hover:text-blue-600 transition-colors">Ana Səhifə</a>
              <a href="#xidmetler" className="text-gray-700 hover:text-blue-600 transition-colors">Xidmətlər</a>
              <a href="#qiymetler" className="text-gray-700 hover:text-blue-600 transition-colors">Qiymətlər</a>
              <a href="#haqqimizda" className="text-gray-700 hover:text-blue-600 transition-colors">Haqqımızda</a>
              <a href="#elaqe" className="text-gray-700 hover:text-blue-600 transition-colors">Əlaqə</a>
              <div className="pt-4 border-t">
                <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
                  <Phone className="h-4 w-4" />
                  <span>+994705225000</span>
                </div>
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => {
                    const contactSection = document.getElementById('elaqe');
                    contactSection?.scrollIntoView({ behavior: 'smooth' });
                    setIsMenuOpen(false);
                  }}
                >
                  Randevu Al
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};