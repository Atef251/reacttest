import React from 'react'
import './Home.css'
import image from '../../Assets/home img/avataaars.svg'
export default function Home() {
return (
    <div className="home">
        <div className='home-content d-flex flex-column align-items-center justify-content-center'>
           <div className='img-container'>
            <img
                src={image}
                alt="Smiling cartoon avatar with short brown hair and glasses, wearing a blue shirt, set against a plain light background, conveying a friendly and welcoming mood"
            />
            </div>
            <h1 className="text-uppercase text-white fw-bolder py-3">Start Framework</h1>
          <div className='homestar text-center text-white position-relative'>
          <i class="fa-solid fa-star fa-xlg fs-4 "></i>
       </div> 
       <p class="text-white py-3">Graphic Artist - Web Designer - Illustrator</p>
        </div>
    </div>
)
}
