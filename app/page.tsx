import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import TrustedTechnologies from "@/components/sections/TrustedTechnologies";
import About from "@/components/sections/About";
import SelectedWork from "@/components/sections/SelectedWork";
import Principles from "@/components/sections/Principles";
import TechStack from "@/components/sections/TechStack";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustedTechnologies />
      <About />
      <SelectedWork />
      <Principles />
      <TechStack />
      <Contact />
      <Footer />
    </main>
  );
}