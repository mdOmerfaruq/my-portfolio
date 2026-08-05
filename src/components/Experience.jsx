function Experience() {
  return (
    <section id="experience" className="bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900">
            Experience & Education
          </h2>

          <p className="text-gray-600 mt-4">
            My academic and professional journey
          </p>
        </div>

        <div className="space-y-8">

          {/* Research Assistant */}

          <div className="bg-white shadow-lg rounded-xl p-8 border-l-4 border-cyan-500">

            <h3 className="text-2xl font-bold">
              Research Assistant
            </h3>

            <h4 className="text-cyan-600 font-semibold mt-2">
              Institute for Advanced Research (IAR), UIU
            </h4>

            <p className="text-gray-500 mt-1">
              January 2025 – Present
            </p>

            <ul className="list-disc ml-6 mt-4 space-y-2 text-gray-700">
              <li>Worked on ML-Based Cross-Tier Data Security for WBANs.</li>
              <li>Implemented Machine Learning techniques.</li>
              <li>Prepared research documentation and publications.</li>
              <li>Conducted literature review and technical analysis.</li>
            </ul>

          </div>

          {/* Internship */}

          <div className="bg-white shadow-lg rounded-xl p-8 border-l-4 border-green-500">

            <h3 className="text-2xl font-bold">
              Software Development Intern
            </h3>

            <h4 className="text-green-600 font-semibold mt-2">
              Edusoft Consultants Limited
            </h4>

            <p className="text-gray-500 mt-1">
              February 2026 – May 2026
            </p>

            <ul className="list-disc ml-6 mt-4 space-y-2 text-gray-700">
              <li>Developed enterprise software using ASP.NET and PHP.</li>
              <li>Worked with MySQL databases.</li>
              <li>Debugged and optimized applications.</li>
              <li>Improved software workflow and implementation.</li>
            </ul>

          </div>

          {/* Education */}

          <div className="bg-white shadow-lg rounded-xl p-8 border-l-4 border-blue-500">

            <h3 className="text-2xl font-bold">
              Bachelor of Science in Computer Science & Engineering
            </h3>

            <h4 className="text-blue-600 font-semibold mt-2">
              United International University
            </h4>

            <p className="text-gray-500 mt-1">
              Major: Software Engineering
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;