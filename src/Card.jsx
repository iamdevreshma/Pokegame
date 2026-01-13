import React, { useContext, useEffect } from 'react'
import PokeContext from './context/PokeContext'
import { fetchPokemon } from './context/PokeService'

const Card = () => {

const {pokemon , dispatch,score , life , visibility} = useContext(PokeContext)

const getPokemon = async () => {
  const data = await fetchPokemon()
dispatch({
  type : "GET_POKEMON",
  payload:{name : data.name , imageURL : data.sprites.other.dream_world.front_default}
})
}

const restartGame =() =>{
  window.location.href = "/"
}

useEffect(() =>{
  getPokemon()
} ,[])

if(score === 1000){
  return(
    <div className="border border-gray-300 rounded-md p-4 mx-10">
  <h1 className='text-green-500 text-center font-bold'>Congratulation!!! You Won The Game!!</h1>
<button onClick={() => restartGame()} className=' cursor-pointer my-2 w-full bg-emerald-500 py-2 hover:bg-emerald-600 rounded-md text-sm font-bold text-white mt-6'>Play Again</button>
</div>
  )
}

if(life === 0){
  return(
    <div className="border border-gray-300 rounded-md p-4 mx-10">
  <h1 className='text-red-500 text-center font-bold'>Sorry!!!You Loose The Game!!</h1>
<button onClick={() => restartGame()} className=' cursor-pointer my-2 w-full bg-red-500 py-2 hover:bg-red-600 rounded-md text-sm font-bold text-white mt-6'>Play Again</button>
</div>
  )
}

if(!pokemon){
  return(
    <div className='flex items-center justify-center'>
    <img className='h-12' src="https://i.pinimg.com/originals/38/11/24/381124ab06027e3a5bb9548118784e38.gif" alt="" />
    </div>
  )
}   

  return (
   <div className="border flex item-center justify-center border-gray-300 rounded-md p-4 mx-10">
  <img className= {!visibility ? 'brightness-0 h-52': "brightness-0 h-52"} src={pokemon ?.imageURL} alt="pokemon" />
</div>
  )
}

export default Card