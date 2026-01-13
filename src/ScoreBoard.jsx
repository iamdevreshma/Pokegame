import React, { useContext } from 'react'
import PokeContext from './context/PokeContext'

const ScoreBoard = () => {

const {score , life} = useContext(PokeContext)


  return (
   <div className='flex items-center py-2 justify-between my-2'>
  <p className='text-gray-800 font-bold'>Score :{score}</p>
  <div className='flex'>
    {
      life === 3 ? (
        <>
          <img className='h-8' src="https://www.vhv.rs/dpng/d/394-3943212_pokemon-pokmon-pokeball-pokball-pokemon-go-pokem-pokemon.png" alt="" />
    <img className='h-8' src="https://www.vhv.rs/dpng/d/394-3943212_pokemon-pokmon-pokeball-pokball-pokemon-go-pokem-pokemon.png" alt="" />
    <img className='h-8' src="https://www.vhv.rs/dpng/d/394-3943212_pokemon-pokmon-pokeball-pokball-pokemon-go-pokem-pokemon.png" alt="" />
        </>
      ) : life === 2 ? (
        <>
          <img className='h-8' src="https://www.vhv.rs/dpng/d/394-3943212_pokemon-pokmon-pokeball-pokball-pokemon-go-pokem-pokemon.png" alt="" />
    <img className='h-8' src="https://www.vhv.rs/dpng/d/394-3943212_pokemon-pokmon-pokeball-pokball-pokemon-go-pokem-pokemon.png" alt="" />
    
        </>
      ) : (<>
        <img className='h-8' src="https://www.vhv.rs/dpng/d/394-3943212_pokemon-pokmon-pokeball-pokball-pokemon-go-pokem-pokemon.png" alt="" />
    
      </>)
    }
  </div>
</div>
  )
}

export default ScoreBoard