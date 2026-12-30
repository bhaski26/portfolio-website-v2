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
import { marqueeTop, marqueeBottom } from "./data/portfolioData";

function App() {
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="App relative min-h-screen bg-black text-white">
      <PageLoader />
      <CustomCursor />
      <Navbar />

      <main id="main-content">
        <Hero />
        <Marquee items={marqueeTop} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Marquee items={marqueeBottom} speed={45} />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
