import React from "react";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Projects from "./Components/Projects";
import Navbar from "./Components/Navber";

function App() {
  return (
    <div>
        <Navbar/>
      <Home />
      <About />
      <Projects/>
      <Contact />
    </div>
  );
}

export default App;
