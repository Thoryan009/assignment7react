import React from 'react'
import { MdDeleteForever } from "react-icons/md";

export default function SelectedPlayer({player, handlePlayerDelete}) {
const {name, player_image, batting_style} = player
return (
<div className='flex justify-between items-center border border-gray-200 rounded-lg p-4 w-382'>
    <div className='flex gap-5 '>
        <img width={80} className='rounded-md' src={player_image} alt="" />
        <div>
            <h3 className='font-bold text-2xl'>{name}</h3>
            <p>{batting_style}</p>
        </div>
    </div>
    <div onClick={() => handlePlayerDelete(player)}>
        <MdDeleteForever color='red' />
    </div>

</div>
)
}
