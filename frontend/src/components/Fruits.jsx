import '../styles/Fruits.css'

function Fruits(props) {
    return (
        <div className="tutor-list">
            {props.fruitsList.map((item, index) => {
                return (
                    <div className='kartu-tutor' key={index}>
                        <img src={item.image} alt={item.name} />
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                    </div>
                )
            })}
        </div>
    )
}

export default Fruits
