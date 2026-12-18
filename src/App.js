import { useEffect, useRef } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Sidebar, { MobileNav } from "./components/sidebar/Sidebar";
import About from "./components/about/About";
import Experience from "./components/experience/Experience";
import Projects from "./components/projects/Projects";
import Skills from "./components/skills/Skills";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";
import useActiveSection from "./hooks/useActiveSection";
import { sections } from "./data/profile";

const sectionIds = sections.map((s) => s.id);

function App() {
  const active = useActiveSection(sectionIds);
  const spot = useRef(null);

  useEffect(() => {
    const move = (e) => {
      spot.current?.style.setProperty("--x", `${e.clientX}px`);
      spot.current?.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <div ref={spot} className="spotlight" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-page px-4 sm:px-8 lg:flex lg:gap-12 xl:gap-20 xl:px-12">
        <MobileNav active={active} />
        <Sidebar active={active} />
        <main className="pt-4 lg:w-[54%] lg:pt-20">
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
          <Footer />
        </main>
      </div>
      <ToastContainer position="bottom-right" theme="colored" />
    </>
  );
}

export default App;
