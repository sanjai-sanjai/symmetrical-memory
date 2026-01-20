import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedCarousel from "./components/FeaturedCarousel";
import BeforeAfter from "./components/BeforeAfter";
import ProjectsGrid from "./components/ProjectsGrid";
import Services from "./components/Services";
import Tools from "./components/Tools";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App bg-[#0A0A0A] min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedCarousel />
      <BeforeAfter />
      <ProjectsGrid />
      <Services />
      <Tools />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
