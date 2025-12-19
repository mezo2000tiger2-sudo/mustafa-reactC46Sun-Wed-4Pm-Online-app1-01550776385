import React from 'react'
import Card from '../../components/Card/Card.jsx';
import { useState , useEffect} from 'react'

export default function Portofolio() {
  const [IMG, setIMG] = useState(null)
  function getIMG(img){
    console.log(img);
     setIMG(img);
    return true; 
  }
  useEffect(() => {
    document.title = "Portofolio";
  }, [])
  return (
    <>

    <div className='flex justify-center items-center bg-white text-[#2c3e50] py-10 w-full'>
      <div className="text-center">
        <h2 className='font-Noto-Sans text-4xl font-bold uppercase '>portfolio component</h2>
          <div className="star-line flex justify-center items-center my-6">
              <div className='w-20 h-1 bg-[#2c3e50] me-3'></div>
              <i class="fa-solid fa-star"></i>
              <div className='w-20 h-1 bg-[#2c3e50] ms-3'></div>
          </div>
              <div className="flex flex-wrap  justify-center items-center ">
                <Card getIMG={getIMG} img="./src/assets/poert1.png"/>
                <Card getIMG={getIMG} img="./src/assets/port2.png"/>
                <Card getIMG={getIMG} img="./src/assets/port3.png"/>
                <Card getIMG={getIMG} img="./src/assets/poert1.png"/>
                <Card getIMG={getIMG} img="./src/assets/port2.png"/>
                <Card getIMG={getIMG} img="./src/assets/port3.png"/>
              </div>
      </div>
    </div>
    {IMG && <div onClick={() => {setIMG(null)}} className="fixed top-0 left-0 w-full z-50 bg-[#0D6EFD40] h-full flex justify-center items-center">
       <img src={IMG} alt=""  className='w-1/2'/>
    </div>}
    </>
    
  )
}
