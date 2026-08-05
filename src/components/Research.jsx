function Research() {
  return (
    <section id="research" className="bg-slate-100 py-24">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center">
          <h2 className="text-5xl font-bold text-slate-900">
            Research & Publications
          </h2>

          <p className="mt-5 text-lg text-gray-600">
            Research experience, publications and academic interests
          </p>
        </div>

        {/* Research Areas */}

        <div className="mt-16">

          <h3 className="text-3xl font-bold mb-8">
            Research Interests
          </h3>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-white p-6 rounded-xl shadow">
              <h4 className="text-xl font-bold">Artificial Intelligence</h4>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h4 className="text-xl font-bold">Machine Learning</h4>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h4 className="text-xl font-bold">Computer Vision</h4>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h4 className="text-xl font-bold">Robotics</h4>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h4 className="text-xl font-bold">Human–Computer Interaction</h4>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h4 className="text-xl font-bold">Human–Robot Interaction</h4>
            </div>

          </div>

        </div>

        {/* Publication */}

        <div className="mt-20">

          <h3 className="text-3xl font-bold mb-8">
            Featured Publication
          </h3>

          <div className="bg-white rounded-xl shadow-lg p-8">

            <h3 className="text-2xl font-bold text-cyan-600">
              Energy Efficient Software Development Through Algorithm Optimization
            </h3>

            <p className="mt-4 text-gray-600">
              First Author • Springer Conference Proceedings
            </p>

            <p className="mt-2 text-gray-600">
              ICTIS 2025 International Conference,
              Cornell University,
              New York, USA
            </p>

            <a
  href="https://doi.org/10.1007/978-981-95-1365-9_38"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-8 bg-cyan-600 text-white px-6 py-3 rounded-lg hover:bg-cyan-700 transition duration-300"
>
  View Publication
</a>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Research;