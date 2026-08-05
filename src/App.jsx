import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Research from "./components/Research";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Publications from "./components/Publications";
import Achievements from "./components/Achievements";
import Certificates from "./components/Certificates";
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Research />
      <Projects />
      <Publications />
      <Experience />
      <Achievements />
      <Certificates />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}

export default App;