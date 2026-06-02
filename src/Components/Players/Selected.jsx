import React from 'react'
import SelectedPlayer from './SelectedPlayer'

export default function Selected({handleToggle, selectedPlayer, handlePlayerDelete}) {
return (
<div>
    <div className='container mx-auto '>
        <div className='flex justify-between'>
            <p className='font-bold text-xl mb-5'>Selected Players ({selectedPlayer.length}/6)</p>

        </div>
        <div className="grid lg:grid-cols-1 md:grid-cols-1 gap-2 my-10">
            {selectedPlayer.map((player) =>  <SelectedPlayer handlePlayerDelete={handlePlayerDelete} player={player}></SelectedPlayer>)}
        </div>
        <button className='bg-lime-300 p-3 rounded-lg' onClick={() => handleToggle("available")}>+ Add More player</button>
    </div>
</div>
)
}
