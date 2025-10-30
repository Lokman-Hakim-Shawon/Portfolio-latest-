"use client"

import About from "@/components/About";
import Contact from "@/components/Contact";
import Galleries from "@/components/Galleries";
import HeroSection from "@/components/HeroSection";
import ProjectGrid from "@/components/ProjectGrid";
import Skills from "@/components/Skills";

export default function Home() {
  return (
   <>
    <HeroSection/>
    <section id="work" className="py-24 max-w-6xl mx-auto px-6">
        <ProjectGrid />
        <Skills/>
        <About/>
        <Galleries/>
        <Contact/>
      </section>
   </>
  );
}
