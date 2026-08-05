function About() {
  return (
    <section
      id="about"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center">

          <h2 className="text-5xl font-bold text-slate-900">
            About Me
          </h2>

          <div className="w-24 h-1 bg-cyan-500 mx-auto mt-4 rounded"></div>

        </div>

        <div className="grid md:grid-cols-2 gap-14 mt-16 items-center">

          {/* Left Side */}

          <div>

            <h3 className="text-3xl font-bold text-slate-800 mb-6">
              AI Researcher & Software Engineer
            </h3>

            <p className="text-gray-600 leading-8 text-lg">

              I am a Computer Science graduate from
              United International University (UIU),
              Bangladesh.

              My research focuses on Artificial Intelligence,
              Machine Learning, Robotics,
              Computer Vision,
              Human Computer Interaction,
              Human Robot Interaction,
              and Intelligent Software Systems.

              I enjoy developing AI-powered solutions that solve
              real-world problems through intelligent automation
              and software engineering.

            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">

              <div>

                <h4 className="font-bold text-slate-900">
                  Name
                </h4>

                <p className="text-gray-600">
                  Md. Omer Faruq
                </p>

              </div>

              <div>

                <h4 className="font-bold text-slate-900">
                  Degree
                </h4>

                <p className="text-gray-600">
                  B.Sc. in CSE
                </p>

              </div>

              <div>

                <h4 className="font-bold text-slate-900">
                  Major
                </h4>

                <p className="text-gray-600">
                  Software Engineering
                </p>

              </div>

              <div>

                <h4 className="font-bold text-slate-900">
                  Country
                </h4>

                <p className="text-gray-600">
                  Bangladesh
                </p>

              </div>

            </div>

          </div>

          {/* Right Side */}

          <div>

            <div className="grid grid-cols-2 gap-6">

              <div className="bg-cyan-500 text-white rounded-xl p-8 text-center shadow-lg">

                <h1 className="text-5xl font-bold">
                  01
                </h1>

                <p className="mt-3">
                  Springer Publication
                </p>

              </div>

              <div className="bg-slate-900 text-white rounded-xl p-8 text-center shadow-lg">

                <h1 className="text-5xl font-bold">
                  10+
                </h1>

                <p className="mt-3">
                  Projects
                </p>

              </div>

              <div className="bg-white border rounded-xl p-8 text-center shadow">

                <h1 className="text-5xl font-bold text-cyan-500">
                  AI
                </h1>

                <p className="mt-3 text-gray-600">
                  Research
                </p>

              </div>

              <div className="bg-white border rounded-xl p-8 text-center shadow">

                <h1 className="text-5xl font-bold text-cyan-500">
                  UIU
                </h1>

                <p className="mt-3 text-gray-600">
                  Research Assistant
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;