
import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./sections/About";
import LampToggle from "./components/LampToggle";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import FloatingDecor from "./decorations/FloatingDecor";
import "./decorations/FloatingDecor.css";

function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark((previous) => !previous);
  };

  return (
    <div className={`portfolio ${isDark ? "dark-mode" : "light-mode"}`}>
  <FloatingDecor />

  <LampToggle
    isDark={isDark}
    onToggle={toggleTheme}
  />

      <header className="navbar-container">
        <Navbar />
      </header>

      <main>
  <Hero />
  <About />
  <Skills />
  <Projects />
  <Education />
  <Contact />
</main>
    </div>
  );
}

export default App;
