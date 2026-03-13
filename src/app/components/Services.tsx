import { Box, Hammer, Zap, Paintbrush, DoorOpen, FileText, Building2 } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Металлоконструкции",
    description: "Изготовление металлоконструкций для промышленных, коммерческих и частных объектов. От каркасов до готовых сборных конструкций.",
  },
  {
    icon: Hammer,
    title: "Сварочные работы",
    description: "Профессиональная сварка TIG, MIG и электродуговая сварка. Аттестованные сварщики для конструкционных и точных работ.",
  },
  {
    icon: Zap,
    title: "Лазерная резка",
    description: "Высокоточная лазерная резка металла с ЧПУ для сложных форм. Быстрое выполнение, минимальные отходы, идеальные кромки.",
  },
  {
    icon: Paintbrush,
    title: "Порошковая покраска",
    description: "Долговечное порошковое покрытие и профессиональная покраска. Широкая цветовая гамма, защита от коррозии.",
  },
  {
    icon: DoorOpen,
    title: "Ворота и ограждения",
    description: "Изготовление ворот, калиток, перил и ограждений на заказ. Охранные и декоративные решения для любых объектов.",
  },
  {
    icon: FileText,
    title: "Изделия по чертежам",
    description: "Работа по техническим чертежам и спецификациям. Нестандартные заказы, прототипы и специальные проекты.",
  },
  {
    icon: Box,
    title: "Крупные заказы и тендеры",
    description: "Опыт участия в тендерах, контрактах и масштабных заказах. Полный комплект документации и управление проектами.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Наши услуги
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Полный спектр услуг по металлообработке для бизнеса, подрядчиков и крупных производственных проектов.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="border border-gray-200 p-8 hover:border-gray-900 transition group"
              >
                <div className="bg-gray-900 w-14 h-14 flex items-center justify-center mb-6 group-hover:bg-gray-800 transition">
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
