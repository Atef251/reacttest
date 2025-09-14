import Navbar from "./Component/Navbar/Navbar"
import Footer from "./Component/Footer/Footer"
import About from "./Component/About/About"
import Contact from "./Component/Contact/Contact" 
import Home from "./Component/Home/Home";
import Portfolio from "./Component/Portfolio/Portfolio";
import {use, useState } from 'react';

function App() {


  const [activeSection, setActiveSection] = useState("home");


   const [isOpen, setIsOpen] = useState(false);   
  const [selectedItem, setSelectedItem] = useState(null); 

  function closeLayer() {
    setIsOpen(false);
    setSelectedItem(null)
    const layer3 = document.querySelector('.layer3');
    layer3.classList.add('d-none');
  }

  function handleMouseEnter(item) {
    setSelectedItem(item);
    setIsOpen(true);
    const layer3 = document.querySelector('.layer3');
    layer3.classList.remove('d-none');
  }

  return (
    <>
      <Navbar setActiveSection={setActiveSection} />
      
      {activeSection === "home" && <Home />}
      {activeSection === "About" && <About />}
      {activeSection === "contact" && <Contact />}
      {activeSection === "portfolio" && <Portfolio handleMouseEnter={handleMouseEnter} closeLayer={closeLayer} isOpen={isOpen} selectedItem={selectedItem} />}
      <Footer />
    </>
  )
}

export default App
