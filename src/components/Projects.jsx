const projects = [
  {
    title: "AI-Based Recycling & Non-Recycling Robotic Arm",
    description:
      "Developed an AI-powered robotic arm using YOLOv8, OpenCV, and Arduino to automatically classify recyclable and non-recyclable waste.",
    tech: ["YOLOv8", "OpenCV", "Arduino", "Python"],
    github: "https://github.com/mdomerfaruq",
  },
  {
    title: "AI-Based Student Clustering System",
    description:
      "Designed an intelligent student grouping system using K-Means and Hierarchical Clustering algorithms.",
    tech: ["Python", "Machine Learning", "Scikit-learn"],
    github: "https://github.com/mdomerfaruq",
  },
  {
    title: "University HR Management System",
    description:
      "Designed a modern HR management system with role-based dashboards and workflow automation.",
    tech: ["ASP.NET", "MySQL", "Bootstrap"],
    github: "https://github.com/mdomerfaruq",
  },
  {
    title: "Event Management System",
    description:
      "Developed a web-based university event management platform with registration and administration modules.",
    tech: ["PHP", "MySQL", "JavaScript"],
    github: "https://github.com/mdomerfaruq",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-100">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900">
            Featured Projects
          </h2>

          <p className="text-gray-600 mt-4">
            Research and software development projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition duration-300"
            >
              <h3 className="text-2xl font-bold text-cyan-600">
                {project.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-8 bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-cyan-600 transition"
              >
                View on GitHub
              </a>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;