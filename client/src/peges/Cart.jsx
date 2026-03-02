import React from 'react'
import Header from '../components/Header'
import { useStore } from '../storeg/store'
import Cards from '../components/Cards';
import Summary from '../components/Summary';
import CartCards from '../components/CartCards';

function Cart() {
    const cartCards = useStore((state) => state.cartCards)

    return (
        <div>
            <Header />
            <div className='gtidCard'>
                {cartCards.length > 0 ?
                    <>
                        <CartCards cards={cartCards} />
                        <Summary />
                    </>
                    : <div id='empty'>Your cart is empty.</div>}
            </div>
        </div>
    )
}

export default Cart