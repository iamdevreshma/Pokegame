
import React from 'react'
import Navbar from './components/Navbar'
import Card from './Card'
import ScoreBoard from './ScoreBoard'
import Form from './Form'

import { PokeProvider } from './context/PokeContext'

const App = () => {
  return (
    <PokeProvider>
    
   <Navbar/> 
    
<div className="p-8 ">
<h1 className='text-center text-2xl font-semibold'>Who's That Pokeman ?</h1>
</div>

<Card/>

<ScoreBoard/>

<Form/>
    </PokeProvider>
  )
}

export default App