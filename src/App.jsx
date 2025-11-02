import React from 'react'
import CartContainer from './Components/Cart/CartContainer'
import './App.css'
const App = () => {
  return (
    <div className='App'>
      <h1 style={{textAlign:"center"}}>This is My Cart Items</h1>
      <div className='con'>
        <CartContainer/>
      </div>
    </div>
  )
}

export default App