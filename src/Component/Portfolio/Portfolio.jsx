import React from 'react'
import './Portfolio.css'
import img1 from '../../Assets/portfolioImg/1.png'
import img2 from '../../Assets/portfolioImg/2.png'
import img3 from '../../Assets/portfolioImg/3.png'
import img4 from '../../Assets/portfolioImg/4.png'
import img5 from '../../Assets/portfolioImg/5.png'
import img6 from '../../Assets/portfolioImg/6.png'
export default function Portfolio({ handleMouseEnter , closeLayer, isOpen, selectedItem }) {
  const portfolioItems = [
    { id: 1, title: "LOG CABIN", img: img1 },
    { id: 2, title: "TASTY CAKE", img: img2 },
    { id: 3, title: "CIRCUS TENT", img: img3 },
    { id: 4, title: "CONTROLLER", img: img4 },
    { id: 5, title: "LOCKED SAFE", img: img5 },
    { id: 6, title: "SUBMARINE", img: img6 }
  ];

  return (
    <div id='portfolio' className='portfolio position-relative'>
      <h2 className='text-center mt-5'>PORTFOLIO</h2>

      <div className='portfoliostar text-center position-relative'>
        <i className="fa-solid fa-star fa-xlg fs-4 "></i>
      </div>

      <div className='container mt-5 position-relative '>
        <div className='row g-4'>
          {portfolioItems.map(item => (
            <div key={item.id} onClick={() => handleMouseEnter(item)} className='col-md-6 col-lg-4'>
              <div className='portfolio-item position-relative'>
                <img src={item.img} alt={item.title} className='w-100 h-100' />
                <div className='layer position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center'></div>
              </div>
            </div>
          ))}
        </div>
      </div>

    
      {isOpen && (
        <>
          <div className='layer2 position-absolute bg-dark bg-opacity-50 w-100 h-100 start-0'></div>
          <div className='kart bg-white shadow d-flex flex-column align-items-center justify-content-center'>
            <i onClick={closeLayer} className="fa-regular i fa-circle-xmark xIcon position-absolute top-0 end-0 m-3 fs-3"></i>
            <h2 className="text-uppercase fs-1 fw-bolder py-2">{selectedItem?.title}</h2>

            <div className='imgstar text-center position-relative'>
              <i className="fa-solid  fa-star fa-xlg fs-4 "></i>
            </div>
            
            <img className='my-2' src={selectedItem?.img} alt={selectedItem?.title} />
            <p>Description for {selectedItem?.title}</p>
          </div>
        </>
      )}
    </div>
  )
}




