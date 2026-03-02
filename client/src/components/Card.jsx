import React from 'react'
import CartButton from './CartButton'

function Card({ card }) {
    return (
        <div>
            <h1>{card.image}</h1>
            <p>{card.category}</p>
            <h3>{card.name}</h3>
            <p>{card.description}</p>
            <p>{card.price}$</p>
            <CartButton card={card} />
        </div>
    )
}

export default Card