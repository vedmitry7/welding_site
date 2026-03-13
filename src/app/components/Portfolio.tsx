const projects = [
  {
    title: "Металлокаркас здания",
    category: "Промышленное строительство",
    image: "https://images.unsplash.com/photo-1649587345666-0f4ad68aa723?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVlbCUyMGNvbnN0cnVjdGlvbiUyMGJ1aWxkaW5nJTIwZnJhbWV8ZW58MXx8fHwxNzczNDMyMDYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    title: "Промышленная лестница",
    category: "Коммерческий проект",
    image: "https://images.unsplash.com/photo-1767706508383-097054618007?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbmR1c3RyaWFsJTIwbWV0YWwlMjBzdGFpcmNhc2V8ZW58MXx8fHwxNzczNDMyMDYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    title: "Ворота на заказ",
    category: "Частные и коммерческие объекты",
    image: "https://images.unsplash.com/photo-1751482820198-094cc95d8476?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwbWV0YWwlMjBnYXRlJTIwZmVuY2V8ZW58MXx8fHwxNzczNDMyMDU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    title: "Металлические перила",
    category: "Изготовление по чертежам",
    image: "https://images.unsplash.com/photo-1656312186359-a5d902b9fdfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMHJhaWxpbmclMjBmYWJyaWNhdGlvbiUyMGRldGFpbHxlbnwxfHx8fDE3NzM0MzIwNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    title: "Сварочные работы",
    description: "Производство",
    image: "https://images.unsplash.com/photo-1759847552281-60e45956124d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMHdlbGRpbmclMjBmYWJyaWNhdGlvbiUyMGluZHVzdHJpYWx8ZW58MXx8fHwxNzczNDMxOTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Производство",
  },
  {
    title: "Проекты лазерной резки",
    category: "Точные работы",
    image: "https://images.unsplash.com/photo-1764114235891-66ff86abaf87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXNlciUyMGN1dHRpbmclMjBtZXRhbCUyMHdvcmtzaG9wfGVufDF8fHx8MTc3MzQzMTkxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Выполненные работы
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Примеры наших проектов по металлообработке для промышленных, коммерческих и индивидуальных заказов.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-white border border-gray-200 overflow-hidden group hover:border-gray-900 transition"
            >
              <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-gray-600 mb-2">{project.category}</div>
                <h3 className="text-xl font-bold text-gray-900">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
