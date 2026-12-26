import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main
        id="top"
        className="mx-auto min-h-screen max-w-160 border-x border-line px-8 sm:px-12"
      >
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
    </>
  );
}