import { useRef } from "react";
import NavBar from '../component/NavBar';
import Home from '../component/Home';
import About from '../component/About';
import Skill from '../component/Skill';
import Contact from '../component/Contact';
import '../css/Homepage.css';

function Homepage(){
    const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const skillRef = useRef(null);
  const portofolioRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
  <div className="App">
    <header className='header'>
      <NavBar scrollToSection={scrollToSection} refs={{ homeRef, aboutRef, skillRef, portofolioRef, contactRef }}/>
    </header>
    <section className='Home' ref={homeRef}> 
      <Home />
    </section>
    <section className='About' ref={aboutRef}>
      <About/>
    </section>
    <section className='Skill' ref={skillRef}>
      <Skill/>
    </section>
    <section className='Contact' ref={contactRef}>
      <Contact/>
    </section>
  </div>
  );
}

export default Homepage;