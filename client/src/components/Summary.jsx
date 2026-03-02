import React from 'react'
import { useStore } from '../storeg/store'

function Summary() {
    const count = useStore((state)=> state.count)
    const totalPrice = useStore((state)=> Number(state.totalPrice.toFixed(2)))
    
  return (
    <div>Summary</div>
  )
}

export default Summary