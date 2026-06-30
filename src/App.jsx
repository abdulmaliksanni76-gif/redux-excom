import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import ProductDetails from './components/productDetails'
import Navbar from './components/Navbar'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/product/:id' element={<ProductDetails />} />
        <Route  />
      </Routes>
    </>
  )
}

export default App
