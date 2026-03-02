import React from 'react'
import CartButton from './CartButton'
import { useStore } from '../storeg/store';

function Card({ card }) {
    const cartCards = useStore((state) => state.cartCards);
    const isInCart = cartCards.some((item) => item.id === card.id);

    return (
        <div>
            <div>
                <h1 id='title'>{card.image}</h1>
            </div>
            <div id='details'>
                <p id='category'>{card.category}</p>
                <h3>{card.name}</h3>
                <p>{card.description}</p>
            </div>
            <div id='footer'>
                <p><b>{card.price}$</b></p>
                <p>{isInCart?"In cart": "Not in cart"}</p>
            </div>
            <CartButton card={card} />
        </div>
    )
}

export default Card