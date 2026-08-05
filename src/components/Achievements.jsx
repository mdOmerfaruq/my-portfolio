function Achievements() {
  const achievements = [
    {
      title: "Springer Publication",
      description: "First Author of a Springer Conference Proceedings paper.",
    },
    {
      title: "ICTIS 2025 Presenter",
      description: "Presented research at ICTIS 2025, Cornell University, New York, USA.",
    },
    {
      title: "Research Assistant",
      description: "Institute for Advanced Research (IAR), United International University.",
    },
    {
      title: "Software Development Intern",
      description: "Edusoft Consultants Limited.",
    },
    {
      title: "2nd Runner-Up",
      description: "Award received for academic/project excellence.",
    },
    {
      title: "AI Robotics Developer",
      description: "Developed AI-powered robotic systems using YOLOv8 and Arduino.",
    },
  ];

  return (
    <section id="achievements" className="py-24 bg-slate-100">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Achievements
          </h2>

          <p className="text-gray-600 mt-4">
            Academic, research and professional milestones.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {achievements.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition duration-300"
            >
              <h3 className="text-xl font-bold text-cyan-600">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Achievements;