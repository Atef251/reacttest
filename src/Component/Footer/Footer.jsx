import React from 'react'
import './Footer.css'
export default function Footer() {
  return (
    <>
<div className='position-relative'>


    <div className='footer '>
      <div className="container text-center">
<div className="row g-3">

<div className="col-lg-4 mt-5">
<h4 className="text-white text-uppercase py-3 fs-2 fw-bold">Location</h4>
<p className="text-white py-2">2215 John Daniel Drive<br />Clark, MO 65243</p>
</div>

<div className="col-lg-4 mt-5 ">
<h4 className="text-white text-uppercase py-3 fs-2 mb-4 fw-bold">Around the web</h4>
<div className="d-flex icon justify-content-center align-items-center">
<i className="fab fa-facebook footerIcons d-flex justify-content-center align-items-center fs-4 fa-2x mx-3"></i>
<i className="fab fa-twitter footerIcons d-flex justify-content-center align-items-center fs-4 fa-2x mx-3"></i>
<i className="fab fa-linkedin footerIcons d-flex justify-content-center align-items-center fs-4 fa-2x mx-3"></i>
<i className="fab fa-youtube footerIcons d-flex justify-content-center align-items-center fs-4 fa-2x mx-3"></i>
</div>

</div>



<div className="col-lg-4 mt-5">
    <h4 className="text-white text-uppercase py-3 fs-2 fw-bold">About freelancer</h4>
    <p className="text-white py-2 fw-bold">Freelance is a free to use, licensed Bootstrap theme created by Route</p>
    </div>

</div>
    </div>
</div>



    <div className="bg-dark text-light text-center p-3">
      <p className="mb-0">© 2025 Your Company. All rights reserved.</p>
    </div>

<div className='layer3 d-none position-absolute bg-dark bg-opacity-50  w-100 '>

</div>
</div>


    </>
  )
}
