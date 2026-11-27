import { ArrowUpRight } from "lucide-react";
import "./index.css";
import Contact from "./components/Contact";
import Certifications from "./components/Certifications";
import Education from "./components/Education";
import Activities from "./components/Activities";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import VisitorCounter from "./components/VisitorCounter";

function App() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Projects />
        <Activities />
        <Education />
        <Certifications />
        <Skills />
        <Contact />
      </main>
      <footer className="footer container">
        <p>Designed &amp; built with curiosity.</p>
        <a href="#top">
          Back to top <ArrowUpRight size={14} />
        </a>
        <VisitorCounter />
        <small>&copy; {new Date().getFullYear()} Vinumahanthesh G</small>
      </footer>
    </>
  );
}

export default App;
