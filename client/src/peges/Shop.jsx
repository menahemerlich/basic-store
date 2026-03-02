import React from 'react'
import Cards from '../components/Cards'
import Header from '../components/Header'
import { useStore } from '../storeg/store'

function Shop() {
    const cards = useStore((state) => state.cards)

    return (
        <div>
            <Header />
            <Cards cards={cards} />
        </div>
    )
}

export default Shop