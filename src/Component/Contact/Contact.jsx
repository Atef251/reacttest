import React from 'react'
import './Contact.css'
export default function Contact() {
  return (
    <>

 <div className='contact'>
    <h2 className='text-center mt-5'>CONTACT ME </h2>
        <div className='contactstar text-center position-relative'>
            <i class="fa-solid fa-star fa-xlg fs-4 "></i>
        </div>
<div className='container w-50 my-5'>
    <div className='form-floating'>
        <input type="text" className='form-control my-4' id='name' placeholder='Name' />
        <label htmlFor="name">Name</label>
    </div>
    <div className='form-floating'>
        <input type="email" className='form-control my-4' id='email' placeholder='Email' />
        <label htmlFor="email">Email</label>
    </div>

  <div className='form-floating'>
        <input type="tel" className='form-control my-4' id='phone' placeholder='Phone' />
        <label htmlFor="phone">Phone</label>
    </div>

    <div className='form-floating'>
        <textarea className='form-control my-4' id='message' placeholder='Message'></textarea>
        <label htmlFor="message">Message</label>
    </div>

  <button type="submit" className="btn btn-primary rounded-5 fs-5  px-4 py-2 ">Send</button>
</div>


</div>
    </>
  )
}
