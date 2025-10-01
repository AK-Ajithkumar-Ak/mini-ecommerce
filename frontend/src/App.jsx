import './App.css'
import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import {ToastContainer} from 'react-toastify';

import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProudectDetails from './pages/ProudectDetails'
import Cart from './pages/Cart'

function App() {
  const [cartItems, setCartItems] = useState([]);
  
  return (
    <>
    <ToastContainer theme='dark' position='top-right' draggable="mouse" limit={2} />
      <Header cartItems={cartItems}/>
        <Routes>
          <Route path='/' element= {<Home/>} />
          <Route path='/search' element= {<Home/>} />
          <Route path='product/:id' element= {<ProudectDetails cartItems={cartItems} setCartItems={setCartItems}/>} />
          <Route path='/cart' element= {<Cart cartItems={cartItems} setCartItems={setCartItems} />} />
        </Routes>
      <Footer/>
    </>
  )
}

export default App
