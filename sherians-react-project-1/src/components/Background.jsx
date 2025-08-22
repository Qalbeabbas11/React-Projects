import React from 'react'

const Background = () => {
  return (
    <div>
      <div className='w-full fixed h-screen z-[2] '>
         <div className="absolute py-10 w-full flex justify-center font-semibold text-zinc-700 mt-10 text-xl"> Documents</div>
      <h1 className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[13vw] text-zinc-900 tracking-tight leading-none font-semibold'>Docs.</h1>
        </div>
    </div>
  )
}

export default Background
