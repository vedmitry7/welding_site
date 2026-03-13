import { MessageSquare, Calculator, Settings, Paintbrush, Truck } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Заявка и чертежи",
    description: "Свяжитесь с нами с деталями проекта. Отправьте технические чертежи, CAD-файлы или опишите требования.",
  },
  {
    number: "02",
    icon: Calculator,
    title: "Расчёт и планирование",
    description: "Изучаем спецификации, рассчитываем стоимость и предоставляем детальную смету с указанием сроков и условий поставки.",
  },
  {
    number: "03",
    icon: Settings,
    title: "Производство и изготовление",
    description: "Лазерная резка, сварка и сборка квалифицированными специалистами. Контроль качества на каждом этапе.",
  },
  {
    number: "04",
    icon: Paintbrush,
    title: "Покраска и финишная обработка",
    description: "Порошковое покрытие, покраска или обработка поверхности в нашем цехе. Выбор цветов и покрытий на ваше усмотрение.",
  },
  {
    number: "05",
    icon: Truck,
    title: "Доставка и монтаж",
    description: "Бережная упаковка и доставка на ваш объект. Услуги монтажа доступны для сложных проектов.",
  },
];

export function Process() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Как мы работаем
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Отлаженный процесс от первичной консультации до финальной доставки. Чёткая коммуникация на каждом этапе.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="bg-gray-900 w-16 h-16 flex items-center justify-center mb-4">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-gray-200 mb-3">{step.number}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {step.description}
                  </p>
                </div>
                
                {/* Arrow for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-6 h-0.5 bg-gray-300 -ml-3" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
