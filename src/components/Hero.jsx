import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 flex items-center"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center px-8">

        {/* Left */}

        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >

          <p className="text-cyan-400 text-xl">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold text-white mt-3">
            Md. Omer Faruq
          </h1>

          <h2 className="text-3xl mt-5 text-gray-300">
            AI Researcher • Software Engineer
          </h2>

          <p className="mt-8 text-gray-400 leading-8">
            Research-oriented Computer Science graduate specializing in
            Artificial Intelligence, Machine Learning,
            Robotics, Computer Vision,
            Human–Computer Interaction,
            Human–Robot Interaction,
            and Intelligent Software Systems.
          </p>

          <div className="flex gap-5 mt-10">

           <a
  href="/cv.pdf"
  download
  className="bg-cyan-500 text-white px-8 py-3 rounded-lg"
>
  Download CV
</a>
            <a
              href="https://github.com/mdomerfaruq"
              target="_blank"
              rel="noreferrer"
              className="border border-cyan-500 px-6 py-3 rounded-lg text-cyan-400 hover:bg-cyan-500 hover:text-white"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/md-omer-faruq-61b712253"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-cyan-500 px-6 py-3 rounded-lg text-cyan-400 hover:bg-cyan-500 hover:text-white"
            >
              <FaLinkedin size={22} />
            </a>

          </div>

        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >

          <img
            src="/profile.jpg"
            alt="Profile"
            className="w-96 h-96 rounded-full border-8 border-cyan-500 shadow-2xl object-cover"
          />

        </motion.div>

      </div> 
    </section>
  );
}

export default Hero;