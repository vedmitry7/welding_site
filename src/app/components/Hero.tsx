import { ArrowRight, FileText } from "lucide-react";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-gray-900 text-white">
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1759847552281-60e45956124d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMHdlbGRpbmclMjBmYWJyaWNhdGlvbiUyMGluZHVzdHJpYWx8ZW58MXx8fHwxNzczNDMxOTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
          alt="Metal fabrication" 
          className="w-full h-full object-cover opacity-20"
        />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Производство металлоконструкций и сварочные работы
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl">
            Полный цикл производства от проекта до монтажа. Профессиональная сварка, лазерная резка металла, порошковая покраска и изготовление изделий по чертежам для крупных заказов и тендеров.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={scrollToContact}
              className="inline-flex items-center justify-center bg-white text-gray-900 px-8 py-4 hover:bg-gray-100 transition"
            >
              Обсудить проект
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button 
              onClick={scrollToContact}
              className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 hover:bg-white hover:text-gray-900 transition"
            >
              <FileText className="mr-2 h-5 w-5" />
              Отправить чертежи
            </button>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="relative border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-1">15+</div>
              <div className="text-gray-400">Лет опыта</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-1">500+</div>
              <div className="text-gray-400">Выполненных проектов</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-1">100%</div>
              <div className="text-gray-400">Контроль качества</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-1">24/7</div>
              <div className="text-gray-400">Производственные мощности</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}