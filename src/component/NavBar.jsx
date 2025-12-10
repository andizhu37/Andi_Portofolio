import { useState } from "react";
import { Link } from "react-router-dom";
import '../css/Navbar.css';

function NavBar({ scrollToSection, refs }){
    const [isOpen, setIsOpen] = useState(false);
    
    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return <nav className="navbar">
        <div className="navbar-brand">
            <span className="nav-link" onClick={() => scrollToSection(refs.homeRef)}>Portofolio</span>
        </div>
        <div className={`navbar-links ${isOpen ? "close" : ""}`}>
            <span className="nav-link" onClick={() => { scrollToSection(refs.homeRef); setIsOpen(false);}}>Home</span>
            <span className="nav-link" onClick={() => { scrollToSection(refs.aboutRef); setIsOpen(false)}}>About</span>
            <span className="nav-link" onClick={() => { scrollToSection(refs.skillRef); setIsOpen(false)}}>Skill</span>
            <span className="nav-link" onClick={() => { scrollToSection(refs.contactRef); setIsOpen(false)}}>Contact</span>
        </div>

        <div className="hamburger" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
        </div>
    </nav>
}

export default NavBar;