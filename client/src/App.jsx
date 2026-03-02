import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Cards from './components/Cards'
import Cart from './peges/Cart'
import Shop from './peges/Shop'
import { useStore } from './storeg/store'
import { useEffect } from 'react'

function App() {
  const fetchProducts = useStore((state) => state.fetchProducts);

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className='body'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Shop />} />
          <Route path='/cart' element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
