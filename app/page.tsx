import HeroScrollAnimation from "@/components/hero-scroll-animation";
import Skills from "./layouts/skills";
import Projects from "./layouts/projects";
import Contact from "./layouts/contact";
import Navbar from "@/components/Navbar";
import { Pointer } from "@/components/ui/pointer";

export default function Home() {
  return (
    <>
      <Pointer />
      <Navbar />
      <HeroScrollAnimation />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}
