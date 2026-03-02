import { useStore } from '../storeg/store';
import Card from './Card';

function Cards() {
    const cards = useStore((state) => state.cards)

    return (
        <div className='cards'>
            {cards.map(item => {
                return (
                    <div className='card' key={item.id}>
                        <Card card={item} />
                    </div>
                )
            })}
        </div>
    )
}

export default Cards