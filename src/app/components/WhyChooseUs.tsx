import { Award, Factory, FileCheck, Layers, TrendingUp } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Многолетний опыт",
    description: "Более 15 лет экспертизы в металлообработке, сварке и промышленных проектах. Проверенный опыт успешной реализации.",
  },
  {
    icon: Factory,
    title: "Производственные мощности",
    description: "Современное оборудование: лазерная резка, сварочные посты, покрасочный цех. Возможность крупносерийного производства.",
  },
  {
    icon: FileCheck,
    title: "Работа по чертежам",
    description: "Изготовление по техническим спецификациям, CAD-файлам и индивидуальным чертежам. Инженерная поддержка сложных проектов.",
  },
  {
    icon: Layers,
    title: "Полный цикл производства",
    description: "От первичной консультации и расчёта до изготовления, покраски и доставки. Полное управление проектом под одной крышей.",
  },
  {
    icon: TrendingUp,
    title: "Крупные объёмы",
    description: "Возможности для масштабных контрактов, тендерных проектов и постоянных заказов. Надёжный партнёр для бизнес-клиентов.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Почему выбирают нас
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Надёжный производственный партнёр для подрядчиков, бизнеса и крупных проектов.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div key={index} className="flex flex-col">
                <div className="flex items-start mb-4">
                  <div className="bg-gray-900 w-12 h-12 flex items-center justify-center mr-4 flex-shrink-0">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mt-2">
                    {reason.title}
                  </h3>
                </div>
                <p className="text-gray-600 ml-16">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
