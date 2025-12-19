import React from 'react'

import { useEffect } from 'react'
export default function About() {
  useEffect(() => {
        document.title = "About";
      }, [])
  return (
    <div className="flex justify-center items-center bg-[#1abc9c] text-white py-36 w-full px-10">
        <div className="text-center  md:px-28">
            <h2 className='font-Noto-Sans text-4xl font-bold uppercase '>about component</h2>
            <div className="star-line flex  justify-center items-center my-2">
                <div className='w-20 h-1 bg-white me-3'></div>
                <i class="fa-solid fa-star"></i>
                <div className='w-20 h-1 bg-white ms-3'></div>
            </div> 
            <div className="star-line flex justify-center items-center mt-6 gap-5 flex-col md:flex-row">
                <p className='text-start'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization. </p>
                <p className='text-start'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization. </p>
            </div>
        </div>
    </div>
  )
}
