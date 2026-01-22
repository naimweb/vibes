import React from 'react'


function Video() {
  return (
      <>
         <section className='p-5 bg-amber-100 lg:flex-row'>
             <h1 className='text-5xl text-center mb-6 text-red-400  w-180 m-auto p-3'>the design dosent not matter </h1>
             <div className='flex justify-center p-5 hover:bg-gray-400'>
                <img className = "object-cover w-full m-auto rounded-xl"  src="https://i.ytimg.com/vi/iBcjzaOvE94/maxresdefault.jpg" alt="" />
             </div>
         </section>
      </>
  )
}

export default Video