"use client";

import { useEffect } from "react";
import { useLenis } from "@/hooks/useLenis";

import ScrollProgress from "@/components/layout/ScrollProgress";
import Navbar from "@/components/layout/Navbar";
import CustomCursor from "@/components/common/CustomCursor";
import ThemeToggle from "@/components/common/ThemeToggle";
import FloatingCTA from "@/components/common/FloatingCTA";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Expertise from "@/components/sections/Expertise";
import Portfolio from "@/components/sections/Portfolio";
import Testimonials from "@/components/sections/Testimonials";
import Process from "@/components/sections/Process";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  useLenis();

  useEffect(() => {
    // Prefers-reduced-motion: disable cursor
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!media.matches) {
      document.body.style.cursor = "none";
    }
    return () => {
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <ThemeToggle />
      <FloatingCTA />

      <main>
        <Hero />
        <About />
        <Services />
        <Expertise />
        <Portfolio />
        <Testimonials />
        <Process />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
