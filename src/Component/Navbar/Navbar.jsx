import React from 'react'
import './Navbar.css'

export default function Navbar({ setActiveSection }) {

  function handleSectionChange(section) {
    
    setActiveSection(section);
  }
  
  function activeLink(e) {
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => link.classList.remove('active'));
    e.currentTarget.classList.add('active');
  }
  function active(){
   const links = document.querySelectorAll('.nav-link');
    links.forEach(link => link.classList.remove('active')); 
  }



  window.addEventListener('scroll', () => {
       if (window.scrollY > 40) {
            document.querySelector('#navbar').classList.replace('p-4', 'scroll');
        } else {
            document.querySelector('#navbar').classList.replace('scroll', 'p-4');
        }
    })

  return (
   <>
   <nav id='navbar' className="navbar navbar-expand-lg p-4 z-1 ">
  <div className="container-fluid">
    <a onClick={(e) => {
        handleSectionChange("home");
        active();
      }} className="navbar-brand homebtn fs-3 fw-bolder mb-2 ms-4" href="#">START FRAMEWORK</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto px-5 mb-2 mb-lg-0">
        <li className="nav-item mb-2 ">
          <a onClick={(e) => {
              handleSectionChange("About");
              activeLink(e);
            }} className="nav-link mx-4 px-4 fs-6 fw-bold p-3 aboutbtn " href="#About">ABOUT</a>
        </li>
        <li className="nav-item">
          <a onClick={(e) => {
              handleSectionChange("portfolio");
              activeLink(e);
            }} className="nav-link px-4 mx-4 fs-6 fw-bold p-3" href="#portfolio">PORTFOLIO</a>
        </li>
         <li className="nav-item">
          <a onClick={(e) => {
              handleSectionChange("contact");
              activeLink(e);
            }} className="nav-link px-4 mx-4 fs-6 fw-bold p-3 contactbtn" href="#contact">CONTACT</a>
        </li>
        
      </ul>
     
    </div>
  </div>





</nav>
   
   </>
  )
}







