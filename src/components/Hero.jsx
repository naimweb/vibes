import React from 'react'

function Hero() {
  return (
      <>
          <section className='flex justify-between mt-20 flex-col-reverse lg:flex-row items-center  gap- py-3 px-44  lg:px-16 container mx[] '>
             <div className='flex-1 flex flex-col items-start gap-7 item w-1/2'>
                 <h1 className='text-6xl 
                     text-blue-600 font-bold'>Simply Explained<br/> with illustraion</h1>
                 <p className='text-2xl text-red-300 '>this is very importent and powerfull content</p>
                 <div className='flex gap-5 '>
                  
                  <div className='flex gap-4'>

                        <button className='text-2xl bg-blue-200 text-blue-800 font-bold px-5 py-2 rounded-2xl hover:bg-amber-500 transition-discrete lg:text-center'>submit</button>
                        <button className='text-2xl text-blue-800 font-bold bg-amber-100 px-5 py-2 rounded-2xl'>not submit</button>
                    
                  </div>
                    
                 </div>
                 
             </div>
  

             <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfUvEV4qKn_lxckDDd01lspzo2a9djhy4ZqQ&s" alt="" className='rounded-2xl' />

    

          </section>
      </>
  )
}

export default Hero