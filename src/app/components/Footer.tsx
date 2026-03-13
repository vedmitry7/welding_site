import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Тимофей и компания</h3>
            <p className="text-gray-400 mb-4">
              Профессиональное производство металлоконструкций, сварка и промышленные решения для бизнеса и подрядчиков.
            </p>
            <p className="text-gray-400 text-sm">
              Более 15 лет мастерства в металлообработке и производстве.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Услуги</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white transition">
                  Металлоконструкции
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white transition">
                  Сварочные работы
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white transition">
                  Лазерная резка
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white transition">
                  Порошковая покраска
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white transition">
                  Изготовление по чертежам
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Разделы</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white transition">
                  Наши услуги
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('capabilities')} className="hover:text-white transition">
                  Возможности
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('portfolio')} className="hover:text-white transition">
                  Портфолио
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('process')} className="hover:text-white transition">
                  Процесс работы
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-white transition">
                  Контакты
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Контакты</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start">
                <Phone className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                <a href="tel:+79886687408" className="hover:text-white transition">
                  +7 988 668-74-08
                </a>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                <a href="mailto:zakaz@metallstroy.ru" className="hover:text-white transition">
                  zakaz@metallstroy.ru
                </a>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                <span>
                  Промышленная зона<br />
                  ул. Металлургов, 123<br />
                  Москва, 123456
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Тимофей и компания. Все права защищены. Профессиональное производство металлоконструкций и сварочные работы.</p>
        </div>
      </div>
    </footer>
  );
}
