import { useEffect, useState, useRef } from "react";
import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CommandBar from "./components/CommandBar";
import About from "./components/About";
import Solutions from "./components/Solutions";
import Process from "./components/Process";
import Trust from "./components/Trust";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.7,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Stop scrolling initially during preloader
    lenis.stop();

    // Anchor links
    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach((a) => {
      a.addEventListener("click", (e) => {
        const href = (a as HTMLAnchorElement).getAttribute("href");
        if (!href || href === "#" || href.length < 2) return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target as HTMLElement, { offset: 0, duration: 1.2 });
        }
      });
    });

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Resume scrolling once preloader finishes
  useEffect(() => {
    if (isLoaded && lenisRef.current) {
      lenisRef.current.start();
    }
  }, [isLoaded]);

  return (
    <div className="relative bg-white text-[#1A1A1A] antialiased">
      <Preloader onComplete={() => setIsLoaded(true)} />
      <Navbar />
      <main>
        <Hero isLoaded={isLoaded} />
        <CommandBar />
        <About />
        <Solutions />
        <Process />
        <Trust />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
