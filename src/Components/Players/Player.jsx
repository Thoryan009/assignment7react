import React from 'react'
import { MdMan } from "react-icons/md";

export default function Player({handleSelectedPlayer, player}) {
    const {name, player_image, country, flag, role, batting_style, price} = player
    // console.log(player)
return (
<div>
    <div className='max-w-120 p-4 space-y-3 border border-gray-200 rounded-lg'>
        <img width={450} className='rounded-lg' src={player_image} alt="" />
        <div className='flex gap-2 items-center'>
            <MdMan></MdMan>
            <h2 className='font-bold text-2xl'>{name}</h2>
        </div>
        <div className='flex justify-between items-center'>
            <p className='flex items-center'>
                <span className='mr-2'><img src={flag} width={20} alt="" /></span>
                {country}
            </p> 
            <button className='bg-gray-100 px-3 py-1 rounded-md'>{role}</button>
        </div>
        <hr className='text-gray-200' />
        <p className="font-bold text-lg">Rating</p>
        <div className="flex justify-between">
            <p className='font-bold'>{batting_style}</p>
            <p className='font-extralight'>{batting_style}</p>
        </div>
        <div className="flex justify-between items-center">
            <p className='font-bold'>Price: ${price}</p>
            <button onClick={() => handleSelectedPlayer(player)} className='border border-gray-300 p-3 rounded-lg hover:bg-lime-300 hover:text-white'>Choose Player</button>
        </div>
    </div>
</div>
)
}
