import React from 'react'

export default function Toggle({selectedPlayer, isActive,handleToggle}) {
return (
<div className='container mx-auto flex justify-end mt-20'>
    <div className='flex border border-gray-200 rounded-lg mr-0 items-center  w-fit'>
        <p onClick={()=> handleToggle("available")} className={`${isActive == 'available'?"bg-amber-400":""}
            p-4 rounded-l-lg`}>Available</p>
        <p onClick={()=> handleToggle("selected")} className={`${isActive == 'selected'?"bg-amber-400":""}
            p-4 rounded-r-lg`}>Selected ({selectedPlayer.length})</p>
    </div>
</div>
)
}
