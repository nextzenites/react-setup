function SimpleCard({cardData}) {
    console.log('in simple card',cardData)
    return (
        <div className="card bg-base-100 w-96 shadow-sm">
            <figure>
                <img
                    src={cardData.imageUrl}
                    alt="Shoes"
                    className="max-w-96 max-h-[226px] min-h-[226px]"
                    
                    />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{cardData.cardTitle ?? "Product Name" }</h2>
                <p> {cardData.cardDescription ?? 'Default card description' } </p>
                <div className="card-actions justify-end">
                    <button className="btn btn-primary">Buy Now</button>
                </div>
            </div>
        </div>
    )
}

export default SimpleCard;