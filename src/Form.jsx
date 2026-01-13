import React, { useContext, useEffect, useState } from 'react'
import PokeContext from './context/PokeContext'
import { fetchPokemon } from './context/PokeService'

const Form = () => {

const {dispatch , pokemon , score , life} = useContext(PokeContext)

const [answer , setAnswer] = useState("")

const getPokemon = async () => {
  const data = await fetchPokemon()
dispatch({
  type : "GET_POKEMON",
  payload:{name : data.name , imageURL : data.sprites.other.dream_world.front_default}
})
}


const handleSubmit =(e) => {
  e.preventDefault()

  if(pokemon.name ===answer.toLocaleLowerCase()){

    dispatch({
      type:"INCREASE_SCORE"
    })

    dispatch({
      type:"SET_VISIBILITY"
    })
   
  } else {
     dispatch({
      type:"DECREASE_SCORE"
    })

      dispatch({
      type:"SET_VISIBILITY"
    })
    
  }
 setTimeout(() =>{
  getPokemon()
 },1500)

  setAnswer("")
}



  return (
    <form onSubmit={handleSubmit} className='{score === 1000 || life === 0 ? "hidden" : "my-2"}'>
  <input value={answer} onChange={(e) => setAnswer(e.target.value)} type="text"placeholder='Enter Pokeman Name' className='border border-gray-400 w-full rounded-md p-2.5 my-5'/>
  <button className='bg-emerald-500 hover:bg-emerald-600 rounded-md p-1 cursor-pointer w-full text-white font-bold py-2.5'>Submit Answer</button>
</form>
  )
}

export default Form