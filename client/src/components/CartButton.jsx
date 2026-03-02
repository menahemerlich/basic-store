import React from 'react'
import { useStore } from '../storeg/store'

function CartButton({ card }) {
    const cartCards = useStore((state) => state.cartCards);
    const addToCart = useStore((state) => state.addToCart)
    const removeFromCart = useStore((state) => state.removeFromCart);
    
    const isInCart = cartCards.some((item) => item.id === card.id);

    return (
        <div>
            <button className={isInCart?"":"active"}
                onClick={() =>
                    isInCart
                        ? removeFromCart(card.id)
                        : addToCart(card.id)
                }
            >
                {isInCart ? "Remove form cart" : "Add to cart"}
            </button>
        </div>
    )
}

export default CartButton