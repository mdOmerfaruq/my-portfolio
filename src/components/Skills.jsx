const skills = [
  {
    category: "Programming Languages",
    items: [
      { name: "Python", level: 90 },
      { name: "C++", level: 85 },
      { name: "JavaScript", level: 85 },
      { name: "PHP", level: 80 },
      { name: "C#", level: 75 },
    ],
  },
  {
    category: "AI & Machine Learning",
    items: [
      { name: "Machine Learning", level: 90 },
      { name: "Computer Vision", level: 90 },
      { name: "YOLOv8", level: 96 },
      { name: "OpenCV", level: 95 },
    ],
  },
  {
    category: "Web Development",
    items: [
      { name: "React", level: 80 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
      { name: "Bootstrap", level: 90 },
      { name: "ASP.NET", level: 95 },
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-100">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Technical Skills
          </h2>

          <p className="text-gray-600 mt-4">
            Technologies and tools I use.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">

          {skills.map((group) => (
            <div
              key={group.category}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-cyan-600">
                {group.category}
              </h3>

              {group.items.map((skill) => (
                <div key={skill.name} className="mb-6">

                  <div className="flex justify-between mb-2">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-3">

                    <div
                      className="bg-cyan-500 h-3 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    ></div>

                  </div>

                </div>
              ))}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;