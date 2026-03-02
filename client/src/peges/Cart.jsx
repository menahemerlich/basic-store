import React from 'react'
import Header from '../components/Header'
import { useStore } from '../storeg/store'
import Cards from '../components/Cards';
import Summary from '../components/Summary';

function Cart() {
    const cartCards = useStore((state) => state.cartCards)

    return (
        <div>
            <Header />
            <Summary />
            {cartCards.length > 0 ?
                <Cards cards={cartCards} />
                : <div>הסל ריק</div>}
        </div>
    )
}

export default Cart