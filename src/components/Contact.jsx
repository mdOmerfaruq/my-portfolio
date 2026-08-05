function Contact() {
  return (
    <section id="contact" className="bg-slate-900 text-white py-24">
      <div className="max-w-6xl mx-auto px-8">

        <div className="text-center">

          <h2 className="text-5xl font-bold">
            Contact Me
          </h2>

          <p className="mt-6 text-gray-300">
            Interested in collaboration, research, or software development?
            Feel free to get in touch.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-12 mt-16">

          <div>

            <h3 className="text-2xl font-bold mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">

              <div>
                <h4 className="font-bold text-cyan-400">Email</h4>
                <p>mfaruq212033@gmail.com</p>
              </div>

              <div>
                <h4 className="font-bold text-cyan-400">Location</h4>
                <p>Cumilla, Bangladesh</p>
              </div>

              <div>
                <h4 className="font-bold text-cyan-400">GitHub</h4>
                <a
                  href="https://github.com/mdomerfaruq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400"
                >
                  github.com/mdomerfaruq
                </a>
              </div>

              <div>
                <h4 className="font-bold text-cyan-400">LinkedIn</h4>
                <a
                  href="https://www.linkedin.com/in/md-omer-faruq-61b712253/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400"
                >
                  linkedin.com/in/md-omer-faruq-61b712253/
                </a>
              </div>

            </div>

          </div>

          <div>

            <form className="space-y-6">

  <input
    type="text"
    placeholder="Your Name"
    className="w-full px-5 py-4 rounded-xl border border-gray-300 bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
  />

  <input
    type="email"
    placeholder="Your Email"
    className="w-full px-5 py-4 rounded-xl border border-gray-300 bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
  />

  <textarea
    rows="6"
    placeholder="Write your message..."
    className="w-full px-5 py-4 rounded-xl border border-gray-300 bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition resize-none"
  ></textarea>

  <button
    type="submit"
    className="w-full bg-cyan-500 text-white py-4 rounded-xl font-semibold hover:bg-cyan-600 transition duration-300"
  >
    Send Message
  </button>

</form>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;