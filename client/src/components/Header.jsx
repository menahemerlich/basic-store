import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../storeg/store'

function Header() {
    const navigate = useNavigate()
    const count = useStore((state) => state.count)    
    return (
        <div>
            <h1>Starter Store</h1>
            <button onClick={() => navigate('/')}>Shop</button>
            <button onClick={() => navigate('/cart')}>Cart {count}</button>
        </div>
    )
}

export default Header