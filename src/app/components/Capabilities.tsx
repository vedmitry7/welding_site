const capabilities = [
  {
    title: "Лазерная резка",
    description: "ЧПУ лазерная резка металла толщиной до 20 мм. Прецизионная резка для сложных форм и жёстких допусков.",
    image: "https://images.unsplash.com/photo-1764114235891-66ff86abaf87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXNlciUyMGN1dHRpbmclMjBtZXRhbCUyMHdvcmtzaG9wfGVufDF8fHx8MTc3MzQzMTkxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    title: "Сварка и сборка",
    description: "TIG, MIG и электродуговая сварка аттестованными специалистами. Конструкционная сварка, точная сборка и контроль качества.",
    image: "https://images.unsplash.com/photo-1764114440675-62f1465cbee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMHdvcmtzaG9wJTIwcHJvZHVjdGlvbiUyMGZhY2lsaXR5fGVufDF8fHx8MTc3MzQzMjA1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    title: "Покраска и финишная обработка",
    description: "Собственная камера порошковой покраски и малярный цех. Широкий выбор цветов, антикоррозийная обработка, долговечные покрытия.",
    image: "https://images.unsplash.com/photo-1744960147245-481761e1a799?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dkZXIlMjBjb2F0aW5nJTIwcGFpbnRpbmclMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzM0MzE5MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    title: "Инженерный расчёт",
    description: "Консультации по проектам, работа с техническими чертежами, расчёт стоимости и планирование поставок для крупных контрактов.",
    image: "https://images.unsplash.com/photo-1656312186359-a5d902b9fdfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMHJhaWxpbmclMjBmYWJyaWNhdGlvbiUyMGRldGFpbHxlbnwxfHx8fDE3NzM0MzIwNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export function Capabilities() {
  return (
    <section id="capabilities" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Производственные возможности
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Современное оборудование и квалифицированные специалисты для комплексных услуг металлообработки.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {capabilities.map((capability, index) => (
            <div 
              key={index}
              className="border border-gray-200 overflow-hidden group hover:border-gray-900 transition"
            >
              <div className="aspect-video overflow-hidden bg-gray-100">
                <img 
                  src={capability.image} 
                  alt={capability.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {capability.title}
                </h3>
                <p className="text-gray-600">
                  {capability.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
