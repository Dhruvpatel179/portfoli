import React, { useState } from "react";
import BackgroundEffect from "./components/BackgroundEffect";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Customizer from "./components/Customizer";
import { kothiyaDhruvData } from "./data";
import { PortfolioData } from "./types";

export default function App() {
  const [data, setData] = useState<PortfolioData>(kothiyaDhruvData);

  return (
    <div className="relative min-h-screen text-brand-nearblack overflow-x-hidden selection:bg-brand-gold/20 selection:text-brand-gold-deep">
      {/* Absolute Ambient Background Layers and Star Dust Particles */}
      <BackgroundEffect />

      {/* 3D Glassy Navbar */}
      <Navbar data={data} />

      {/* Main Single Page Layout Sections */}
      <main className="relative z-10">
        <Hero data={data} />
        <About data={data} />
        <Skills data={data} />
        <Experience data={data} />
        <Projects data={data} />
        <Achievements data={data} />
        <Contact data={data} />
      </main>

      {/* Footer Content */}
      <Footer data={data} />

      {/* Live Customizer and Profile Selector Panel */}
      <Customizer currentData={data} onChangeData={setData} />
    </div>
  );
}
