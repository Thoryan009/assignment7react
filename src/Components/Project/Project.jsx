import React, { useState } from 'react'
import Header from '../Header/Header'
import Banner from '../Main/Banner'
import Players from '../Players/Players'
import Newsletter from '../Newsletter/Newsletter'
import Footer from '../Footer/Footer'
import Toggle from '../Players/Toggle'
import Selected from '../Players/Selected'

export default function Project() {

const [isActive, setActive] = useState("available")
const [money, setMoney] = useState(0)
const [selectedPlayer, setSelectedPlayer] = useState([]);

    const addMoney = () => {
        const newMoney = money + 6000000;
        setMoney(newMoney)
    }

const handleToggle = (status) => {
if(status == "available"){
setActive("available")
}
else{
setActive("selected")
}
// console.log(status)
}

const handleSelectedPlayer = (player) => {

   if(selectedPlayer.length >= 6)
   {
    alert("You have already SIX playerin your team. You dont have space to purchase another player. ")
   }
   else{
     if(player.price > money)
    {
        alert('You dont have sufficient balance to purchase this player')
    }
    else{

        const duplicatePlayer  = selectedPlayer.find((p) => p.id == player.id)

        if(duplicatePlayer)
        {
            alert("This player is already purchased")
        }
        else{
            const newMoney = money - player.price;
            setMoney(newMoney);
            const newSelectedPlayer = [...selectedPlayer, player]

            setSelectedPlayer(newSelectedPlayer)
        }
    }
   }

} 

const handlePlayerDelete = (player) => {
    console.log(player.name)
    const newSelectedPlayer = selectedPlayer.filter((p) => p.id != player.id)
    setSelectedPlayer(newSelectedPlayer)
   }

return (
<div>
    <Header money={money}></Header>
    <Banner addMoney={addMoney}></Banner>
    <Toggle selectedPlayer={selectedPlayer} isActive={isActive} handleToggle={handleToggle}></Toggle>
    <div>
        <div className={`${isActive == 'available' ? "block" : "hidden"}`}>
            <Players handleSelectedPlayer={handleSelectedPlayer} isActive={isActive} handleToggle={handleToggle}></Players>
        </div>
        <div  className={`${isActive == 'selected' ? "block" : "hidden"}`}>
            <Selected handleToggle={handleToggle} handlePlayerDelete={handlePlayerDelete} selectedPlayer={selectedPlayer}></Selected>
        </div>

    </div>
    <div className='relative  mx-auto'>
        <Newsletter></Newsletter>
        <Footer></Footer>
    </div>

</div>
)
}
