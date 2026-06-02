import React from 'react'
import './Banner.css'

export default function Banner({addMoney}) {
  return (
   <div className=" container  mx-auto">
     <div className='text-center bg-image space-y-5 py-20 rounded-xl'>
       <div > <img className='mx-auto my-5' src="assets/banner-main.png" alt="" /></div>
        <h1 className='text-3xl font-bold'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
        <p className='text-xl text-gray-400'>Beyond Boundaries Beyond Limits</p>
        <button onClick={addMoney} className='px-2 py-4 border border-amber-400 rounded-xl'><span className='bg-amber-400 text-black rounded-xl px-4 py-3'>Claim Free Credit</span></button>
    </div>
   </div>
  )
}
