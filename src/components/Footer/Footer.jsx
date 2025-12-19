import React from 'react'

export default function Footer() {
  return (
    <>
    <footer className='bg-[#2c3e50] text-white font-Noto-Sans  '>
        <div className="container mx-auto py-20 px-25  flex justify-center text-center">
            <div className="flex gap-y-5 flex-col md:flex-row justify-between">
                <div className='flex-1'>
                    <h2 className='text-2xl'>LOCATION</h2>
                    <h3 className='text-sm my-2'>2215 John Daniel Drive</h3>
                    <h3 className='text-sm'>Clark, MO 65243</h3>
                </div>
                <div className='flex flex-1 items-center flex-col'>
                    <h2 className='text-2xl mb-1.5'>AROUND THE WEB</h2>
                    <div className='flex gap-x-3'>

                    <div className='w-9 h-9 border border-white rounded-full flex justify-center items-center '>
                    <i className="fa-brands fa-facebook " />
                    </div>

                    <div className='w-9 h-9 border border-white rounded-full flex justify-center items-center '>
                    <i class="fa-brands fa-twitter"></i>
                    </div>

                    <div className='w-9 h-9 border border-white rounded-full flex justify-center items-center '>
                    <i class="fa-brands fa-linkedin-in"></i>
                    </div>

                    <div className='w-9 h-9 border border-white rounded-full flex justify-center items-center '>
                    <i class="fa-solid fa-globe"></i>
                    </div>
                    </div>

                </div>
                <div className='flex-1'>
                    <h2 className='text-2xl'>ABOUT FREELANCER</h2>
                    <p className=''>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                </div>
            </div>
        </div>

            <div className="bg-[#1a252f] py-4 text-center">
                <p>Copyright © Your Website 2021</p>
            </div>
    </footer>
    </>
  )
}
