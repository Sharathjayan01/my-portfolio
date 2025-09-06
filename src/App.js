import React from "react";
import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Competitions from "./components/Competitions";
import Projects from "./components/Projects";
import Internships from "./components/Internships";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Header />
      <About />
      <Skills />
      <Competitions />
      <Projects />
      <Internships />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
