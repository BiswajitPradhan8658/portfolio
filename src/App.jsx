import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Marquee from "./components/Marquee";
import Timeline from "./components/Timeline";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-gray-950 text-white">
      <Navbar />
      {/* ── Hero Section ── */}
      <Hero />

      {/* ── About Section ── */}
      <About />

      {/* ── Marquee Separator ── */}
      <Marquee />

      {/* ── Journey/Timeline Section ── */}
      <Timeline />

      {/* ── Experience Section ── */}
      <Experience />

      {/* ── Skills Section ── */}
      <Skills />

      {/* ── Projects Section ── */}
      <Projects />

      {/* ── Contact Section ── */}
      <Contact />

      {/* ── Footer ── */}
      <Footer />
    </div>
  );
}
