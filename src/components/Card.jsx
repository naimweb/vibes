import React from 'react'
import Button from "@mui/material/Button"
import FacebookIcon from '@mui/icons-material/Facebook';

function Card() {
     const  CardOpen = [
        {
             source:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
             heading:"killer boy",
             pera:"it denger zone "
        },
        {
             source:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
             heading:"funny boy",
             pera:"it facts man"
        },
        {
             source:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
             heading:"ayar boy",
             pera:"it gray person"
        },
        {
             source:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
             heading:"local boy",
             pera:"it was mentality"
        },
            
     ]
  return (
      <>
         <section className='bg-amber-100'>
             <div className='container flex flex-col lg:flex-row gap-5 items-start lg-px-1  w-full pl-6 m-auto ml-30  px-5 py-16 '>
       
        {/* left card  */}
                 <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 w-full lg:w-1/2'>

                 {CardOpen.map((card,index)=> (
                     <div key={index} className='p-9 bg-white gap-4 rounded-xl hover:bg-amber-200 trnsition-all text-center'>
                     

                        <div className='flex items-center justify-center'>
                             <img className='w-50 rounded-2xl' src={card.source} alt="" />
                        </div>

                        <div className='text-2xl font-bold mt-3 text-orange-700 shadow'>

                        <div className='flex items-center justify-center'>
                            {card.heading}
                        </div>
                        <div className='flex items-center justify-center'>
                            {card.pera}
                        </div>
                        </div>
                     </div>

                 ))}

                 </div>

      {/* right card */}
                 <div className='flex flex-col mt-0 w-1/2 gap-5 text-2xl p-4'>
                    <h1 className='text-blue-800 font-bold text-5xl mb-20'>Lorem ipsum dolvom hic explicabo ipsa! Autem <br />    ea voluptas perspiciatis,  </h1>
                    <p className='text-amber-500 text-xl hover:shadow-amber-600 hover:cursor-pointer'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, enim? Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates excepturi cumque corporis porro, quisquam saepe expedita molestiae facere natus error.</p>


                      <Button variant='contained'>hello</Button>


                      <div className='mt-23 flex gap-5'>
                        <FacebookIcon />
                        <FacebookIcon />
                        <FacebookIcon />
                         
                      </div>
                 </div>

             </div>
         </section>
      </>
  )
}

export default Card