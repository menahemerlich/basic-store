import React from 'react'
import { useStore } from '../storeg/store'
import CartButton from './CartButton'

function CartCards({cards}) {

    return (
        <div>
            {cards.map(card => {
                return (
                    <div key={card.id} className='cartCard'>
                        <div id='details'>
                            <p id='category'>{card.category}</p>
                            <h3>{card.name}</h3>
                            <p>{card.price}$</p>
                        </div>
                        <div>
                            <CartButton card={card}/>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default CartCards