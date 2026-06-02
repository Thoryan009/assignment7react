import React from 'react'
import './Newsletter.css'
export default function Newsletter() {
  return (
    <div className='container mx-auto absolute bottom-107 left-45'>
        <div className="border border-white rounded-lg my-10 p-4">
            <div className="bg-imagee bg-white text-center space-y-3 py-20 rounded-lg border border-gray-200 border-b-0">
                <h2 className='text-2xl font-bold '>Subscribe to our Newsletter</h2>
                <p className='text-gray-600'>Get the latest updates and news right in your inbox!</p>
                <div className='flex gap-3 justify-center '>
                    <input className='border border-amber-400 px-4 rounded-lg' type="text" placeholder='Enter Your Name' name="" id="" />
                    <button className='bg-amber-400 text-white py-2 px-3 rounded-lg font-bold'>Subscribe</button>
                </div>
            </div>
        </div>

    </div>
  )
}
