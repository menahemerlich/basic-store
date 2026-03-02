import Card from './Card';

function Cards({cards}) {
    return (
        <div>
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