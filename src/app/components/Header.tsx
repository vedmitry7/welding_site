import { Menu, Phone, Mail, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex flex-col">
              <span className="text-xl lg:text-2xl font-bold text-gray-900">Тимофей и компания</span>
              <span className="text-xs text-gray-600 hidden sm:block">Профессиональное производство</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('services')}
              className="text-gray-700 hover:text-gray-900 transition"
            >
              Услуги
            </button>
            <button 
              onClick={() => scrollToSection('capabilities')}
              className="text-gray-700 hover:text-gray-900 transition"
            >
              Возможности
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="text-gray-700 hover:text-gray-900 transition"
            >
              Портфолио
            </button>
            <button 
              onClick={() => scrollToSection('process')}
              className="text-gray-700 hover:text-gray-900 transition"
            >
              Как работаем
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-gray-900 transition"
            >
              Контакты
            </button>
          </nav>

          {/* Contact Info - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="tel:+79886687408" className="flex items-center text-gray-700 hover:text-gray-900">
              <Phone className="h-4 w-4 mr-2" />
              <span>+7 988 668-74-08</span>
            </a>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-gray-900 text-white px-6 py-2.5 hover:bg-gray-800 transition"
            >
              Получить расчёт
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <nav className="px-4 py-4 space-y-3">
            <button 
              onClick={() => scrollToSection('services')}
              className="block w-full text-left py-2 text-gray-700"
            >
              Услуги
            </button>
            <button 
              onClick={() => scrollToSection('capabilities')}
              className="block w-full text-left py-2 text-gray-700"
            >
              Возможности
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="block w-full text-left py-2 text-gray-700"
            >
              Портфолио
            </button>
            <button 
              onClick={() => scrollToSection('process')}
              className="block w-full text-left py-2 text-gray-700"
            >
              Как работаем
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left py-2 text-gray-700"
            >
              Контакты
            </button>
            <div className="pt-4 border-t border-gray-200">
              <a href="tel:+79886687408" className="flex items-center py-2 text-gray-700">
                <Phone className="h-4 w-4 mr-2" />
                <span>+7 988 668-74-08</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}