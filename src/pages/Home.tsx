import About from "@/features/About";
import Contact from "@/features/Contact";
import Experience from "@/features/Experience";
import Hero from "@/features/Hero";
import SelectedWork from "@/features/SelectedWork";
import TechStack from "@/features/TechStack";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Experience />
      <About />
      <TechStack />
      <Contact />
    </>
  );
}
