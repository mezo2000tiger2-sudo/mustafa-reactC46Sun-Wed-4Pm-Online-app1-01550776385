import React from 'react'
import { Link , NavLink } from 'react-router-dom';
import { useState ,useEffect } from 'react';


export default function Nav() {
    const [isopen, setisopen] = useState(false)
    const [expand, setExpand] = useState('py-8');
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setExpand('py-4');
      } else {
        setExpand('py-8');
      }
    };
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  return (
    <>
    <nav className={`bg-[#2c3e50]  text-white ${expand} sticky top-0 z-40 transition-all duration-450 ease-in-out`}>
        <div className="container mx-auto px-9">
            <div className="flex justify-between items-center">
                <h1 className="font-Noto-Sans uppercase text-3xl font-bold"><Link to="/">Start Framework</Link></h1>
                <div>
                <ul className=' gap-4 hidden md:flex'>
                    <li><NavLink className='font-bold  px-2 py-2 rounded-md' to="/About">ABOUT</NavLink></li>
                    <li><NavLink className='font-bold px-2 py-2 rounded-md' to="/portfolio">PORTOFOLIO</NavLink></li>
                    <li><NavLink className='font-bold px-2 py-2 rounded-md' to="/contact">CONTACT</NavLink></li>
                </ul>
                <svg onClick={()=>{setisopen(!isopen)}} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 block md:hidden w-10 h-10">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
                </div>
                
            </div>
            <div className={`overflow-hidden pb-2 transition-all duration-600 ease-in-out ${isopen ? "max-h-60" : "max-h-0"}`}>

            <ul className='gap-y-6 flex flex-col mt-5 md:hidden'>
                    <li><NavLink className='font-bold  px-2 py-2 rounded-md' to="/About">ABOUT</NavLink></li>
                    <li><NavLink className='font-bold px-2 py-2 rounded-md' to="/portfolio">PORTOFOLIO</NavLink></li>
                    <li><NavLink className='font-bold px-2 py-2 rounded-md' to="/contact">CONTACT</NavLink></li>
                </ul>
            </div>
        </div>
    </nav>
    </>
  )
}
