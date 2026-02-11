import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
        
        <footer className="bg-accent-dark text-white py-8">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-sm">© 2025 Nishant Rakhecha. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </>
  );
}
