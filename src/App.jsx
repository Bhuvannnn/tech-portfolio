import { useState, useRef, useEffect } from 'react';
import Navbar from "./components/Navbar";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { DefaultDock } from "./components/Dock";

const App = () => {
  const aboutRef = useRef(null);
  const experienceRef = useRef(null);
  const educationRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  const [showDock, setShowDock] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowDock(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="overflow-x-hidden antialiased">
      
      <div className="fixed top-0 -z-10 h-full w-full">
        <div 
          className="absolute top-0 z-[-2] h-screen w-screen bg-white">
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"> 
        <Navbar/>
        <main className="pt-28 sm:pt-24 pb-24">
          <div ref={aboutRef}>
            <About/>
          </div>
          <div ref={educationRef}>
            <Education/>
          </div>
          <div ref={experienceRef}>
            <Experience/>
          </div>
          <div ref={projectsRef}>
            <Projects/>
          </div>
          <div ref={contactRef}>
            <Contact/>
          </div>
        </main>
      </div>
      
      {showDock && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40">
          <DefaultDock />
        </div>
      )}
    </div>
  );
}

export default App;
