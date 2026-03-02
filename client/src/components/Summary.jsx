import React from 'react'
import { useStore } from '../storeg/store'

function Summary() {
  const count = useStore((state) => state.count)
  const totalPrice = useStore((state) => Number(state.totalPrice.toFixed(2)))
  const clearCart = useStore((state) => state.clearCart)
  return (
    <div className='summary'>
      <p><b>Order summary</b></p>
      <p>Total items: {count}</p>
      <p>Total price: {totalPrice}$</p>
      <button onClick={() => clearCart()}>Clear cart</button>
    </div>
  )
}

export default Summary