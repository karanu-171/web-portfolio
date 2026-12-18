import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Nav from "./components/nav/Nav";
import Hero from "./components/hero/Hero";
import CaseStudies from "./components/work/CaseStudies";
import Engineering from "./components/engineering/Engineering";
import Experience from "./components/experience/Experience";
import Approach from "./components/approach/Approach";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";
import useActiveSection from "./hooks/useActiveSection";
import { sections } from "./data/profile";

const sectionIds = sections.map((s) => s.id);

function App() {
  const active = useActiveSection(sectionIds);

  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Nav active={active} />
      <main>
        <Hero />
        <CaseStudies />
        <Engineering />
        <Experience />
        <Approach />
        <Contact />
      </main>
      <Footer />
      <ToastContainer position="bottom-right" theme="colored" />
    </>
  );
}

export default App;
