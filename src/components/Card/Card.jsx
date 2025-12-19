import React from 'react'

export default function Card(dependaincies) {
  return (
    <div onClick={() => {dependaincies.getIMG(dependaincies.img)}} className="w-1/3 group  overflow-hidden p-2 md:p-7 relative">
        <img src={dependaincies.img} alt="" className='w-full rounded-md'/>
        <div className='absolute inset-2 md:inset-7 flex justify-center items-center bg-[#1abc9ce6] text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100'>
            <i class="fa-solid fa-plus text-4xl md:text-8xl"></i>
        </div>
    </div>
  )
}
