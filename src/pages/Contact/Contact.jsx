import React from 'react'
import { useEffect , useState } from 'react'

export default function Contact() {
    
    const [name, setname] = useState(false)
    const [age, setage] = useState(false)
    const [email, setemail] = useState(false)
    const [PAS, setPAS] = useState(false)
    console.log(name);
    useEffect(() => {
        document.title = "Contact";
      }, [])
    

  return (
    <>
    <div className='flex flex-col justify-center items-center bg-white text-[#2c3e50] py-10 w-full'>

        <h2 className='font-Noto-Sans text-4xl font-bold uppercase text-center'>conatct section</h2>
          <div className="star-line flex justify-center items-center my-6">
              <div className='w-20 h-1 bg-[#2c3e50] me-3'></div>
              <i class="fa-solid fa-star"></i>
              <div className='w-20 h-1 bg-[#2c3e50] ms-3'></div>
          </div>
          <div className="form mt-5 p-5 mx-auto w-full md:w-1/2">
          <label htmlFor="userName" className={`text-[#1ABC9C] transition-all duration-500 block ${name?'translate-y-0':'translate-y-10'} `}>userName : </label>
            <input onChange={(e) => {setname(e.target.value)}} type="text" placeholder='userName ' name='userName' className='z-10 relative rounded-md w-full p-3 bg-white shadow-md focus:outline-none  mt-2'/>
          <label htmlFor="userage" className={`text-[#1ABC9C] transition-all duration-500 block ${age?'translate-y-0':'translate-y-10'} `}>userAge : </label>
            <input onChange={(e) => {setage(e.target.value)}} type="text" placeholder='userAge ' name='userage' className='z-10 relative rounded-md w-full p-3 bg-white shadow-md focus:outline-none  mt-2'/>
          <label htmlFor="useremail" className={`text-[#1ABC9C] transition-all duration-500 block ${email?'translate-y-0':'translate-y-10'} `}>userEmail : </label>
            <input onChange={(e) => {setemail(e.target.value)}} type="text" placeholder='userEmail ' name='useremail' className='z-10 relative rounded-md w-full p-3 bg-white shadow-md focus:outline-none  mt-2'/>

          <label htmlFor="userPAS" className={`text-[#1ABC9C] transition-all duration-500 block ${PAS?'translate-y-0':'translate-y-10'} `}>userPassword : </label>
            <input onChange={(e) => {setPAS(e.target.value)}} type="text" placeholder='userPassword ' name='userPAS' className='z-10 relative rounded-md w-full p-3 bg-white shadow-md focus:outline-none  mt-2'/>


            <button className='bg-[#1ABC9C] text-white px-3 py-2 rounded-md mt-4 '> send Message </button>
          </div>

    </div>

    </>
  )
}
