import React, { useEffect } from "react";
import "./App.css";
import Lenis from "lenis";
import { Toaster } from "./components/ui/toaster";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Marquee from "./components/Marquee";
import PageLoader from "./components/PageLoader";

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="App relative min-h-screen bg-black text-white">
      <PageLoader />
      <CustomCursor />
      <Navbar />

      <main>
        <Hero />
        <Marquee items={["Machine Learning", "Computer Vision", "Backend Engineering", "Data Science", "Generative AI", "Database Design"]} />
        <About />
        <Skills />
        <Projects />
        <Marquee items={["Currently — Bengaluru", "Open to Internships 2026", "Always learning", "Let's build something"]} speed={45} />
        <Experience />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
