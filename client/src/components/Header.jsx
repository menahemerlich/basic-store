import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../storeg/store'

function Header() {
    const navigate = useNavigate()
    const count = useStore((state) => state.count)
    const location = window.location.pathname
    console.log(location);
        
    return (
        <div className='navbar'>
            <h1>Starter Store</h1>
            <div>
            <button onClick={() => navigate('/')} className={location === '/'? "active": ""}>Shop</button>
            <button onClick={() => navigate('/cart')} className={location === '/cart'? "active": ""}>Cart <span>{count}</span></button>
            </div>
        </div>
    )
}

export default Header