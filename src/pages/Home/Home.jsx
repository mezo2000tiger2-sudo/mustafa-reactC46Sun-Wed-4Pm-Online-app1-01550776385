import React from 'react'
import img from '../../assets/poert1.png'
import { useEffect } from 'react'

export default function Home() {
  useEffect(() => {
      document.title = "Home";
    }, [])
  return (
    <>
    <div className="flex justify-center items-center bg-[#1abc9c] text-white py-12 w-full">
        <div className="text-center">
            <img src="./src/assets/avataaars.svg" alt="" className='w-full h-65 mb-7'/>
            <h2 className='font-Noto-Sans text-4xl font-bold uppercase '>start Framework</h2>
            <div className="star-line flex justify-center items-center my-6">
                <div className='w-20 h-1 bg-white me-3'></div>
                <i class="fa-solid fa-star"></i>
                <div className='w-20 h-1 bg-white ms-3'></div>
            </div>
            <p className=''>Graphic Artist - Web Designer - Illustrator</p>
        </div>
    </div>
    </>
  )
}
