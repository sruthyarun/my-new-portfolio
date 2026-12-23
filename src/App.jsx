
import "./App.css";
import Navbar from "./components/Navbar";
import About from "./components/about";
import Contact from "./components/contact";
import Footer from "./components/footer";
import Projects from "./components/projects";
import Home from "./components/home";
import Skills from "./components/skills";

function App() {

  return (
    <div className="portfolio">

      <Navbar />

      <Home />

      <About />

      <Skills />

      <Projects />

      <Contact />

      <Footer />

    </div >
  );
}

export default App;
