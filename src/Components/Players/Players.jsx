import React, { useEffect, useState } from 'react'
import Player from './Player'

export default function Players({handleSelectedPlayer, isActive, handleToggle}) {

    const [players, setPlayers] = useState([])

    useEffect(() => {
        fetch('fakeData.json')
        .then(res => res.json())
        .then(data => setPlayers(data))
    }, [])
    // console.log(typeof(isActive))

  return (
    <div>
        <div className='container mx-auto '>
            <div className='flex justify-between'> 
                <p className='font-bold text-xl mb-5'>Available Players</p>
               
            </div>
           <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-2 my-10">
               {players.map((player) =>   <Player handleSelectedPlayer={handleSelectedPlayer} player = {player}></Player>)}
                 
           </div>
        </div>
    </div>
  )
}
