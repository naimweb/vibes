import React, { useState } from 'react'
import ArrowCircleRightIcon from '@mui/icons-material/ArrowCircleRight';
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';



function Slider() {
     const slider = [
        {
            id :1,
             description:"the  world wich",
             peragraph: "the natioral web world",
             image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIAJSplpFJrMtBJjLoUQzCC8lctxqDn9RS1g&s",

        },
        {
            id :2,
             description:"the  world fun",
             peragraph: "the natioral web world",
             image:"https://www.k12digest.com/wp-content/uploads/2024/03/1-3.jpg"

        },
        {
            id :3,
             description:"the  world catch",
             peragraph: "the natioral web catch",
              image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIAJSplpFJrMtBJjLoUQzCC8lctxqDn9RS1g&s",

        },
     ];

     const [prevData, setIndex] = useState(0);

     const prevSlide=()=> {
        setIndex((prevIndex)=> (prevIndex === 0 ? slider.length-1 :prevIndex-1 ))

     }

     const nextSlide=()=> {
        setIndex((prevIndex)=> prevIndex === slider.length-1 ? 0 : prevIndex + 1  )
     }


    const {image, description, peragraph } = slider[prevData];





      
  return (
       <>
           <section className='bg-amber-300 flex flex-col justify-between  px-50 py-4 mx-w-[1400px] gap-4'>
             <h1 className='m-auto font-bold text-5xl mb-30 hover:text-blue-500' onMouseOver={()=>alert("ekhane na niche slider e click koro vai ")}>simple slider at all 3 data for once clicked</h1>

                 <div className='flex flex-col lg:flex-row   justify-between gap-4 mt-5'>
                    {/* left side */}
                     <div className='flex flex-col gap-4'>
                        <img className='max-w-[20px]' src="public/vite.svg" alt="" /> 
                        <h1 className='text-3xl'>{description}</h1>
                        <p>{peragraph}</p>

                        <div className=' flex flex-row gap-5 justify-between'>
                            <button className='' onClick={prevSlide}>
                                <ArrowCircleRightIcon sx={{fontSize:"30px"}}>

                                </ArrowCircleRightIcon>

                            </button>

                             <button onClick={nextSlide}>
                                <ArrowCircleLeftIcon sx={{fontSize:"30px"}}>

                                </ArrowCircleLeftIcon>

                             </button>
                        </div>
                         


                     </div >

                     {/* right side */}
                     <div className=''>
                        <img src={image} alt="" className='max-w-[200px] h-40 rounded-2xl'/>
 
                     </div>
                 </div>
           </section>
       </>
  )
}

export default Slider