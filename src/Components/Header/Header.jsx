import React, { useState } from 'react'
import { ImCoinDollar } from "react-icons/im";

export default function Header({money}) {


  return (
   <header className='container mx-auto flex items-center justify-between my-10'>
    <div>
        <img src="assets/logo.png" alt="" />
    </div>
    <div className='flex items-center gap-5'>
        <ul className='flex gap-6 text-gray-600'>
            <li>Home</li>
            <li>Fixture</li>
            <li>Teams</li>
            <li>Schedules</li>
        </ul>
        <div className='border border-gray-300 rounded-xl p-2'>
            <p className='flex items-center gap-2'><span>{money}</span> Coin <ImCoinDollar color="orange"/></p>
        </div>
    </div>
   </header>
  )
}
