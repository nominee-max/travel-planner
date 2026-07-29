import React from 'react'

const cardList = [
    {
        name: "Eiffel Tower",
        address: "Paris",
        description: "An iconic symbol of France, offering panoramic views of the city.",
        imageUrl: "https://example.com/eiffel-tower.jpg"
    },
    {
        name: "Great Wall of China",
        address: "Beijing",
        description: "A historic fortification stretching thousands of miles across China.",            
        imageUrl: "https://example.com/great-wall.jpg"
    }
]

type DestinationCardProps = {
    name: string
    address: string
    description: string
    imageUrl: string
}

const DestinationCard = ({ name, address, description, imageUrl }: DestinationCardProps) => {
    return (
        <div className="destination-card">
            <h3>{name}</h3>
            <h5>{address}</h5>
            <p>{description}</p>
            <img src={imageUrl} alt={name} />
        </div>
    )
}
const PlacesToVisit = () => {
  return (
    <div>
      {cardList.map((card, index) => (
        <DestinationCard
          key={index}
          name={card.name}
          address={card.address}
          description={card.description}
          imageUrl={card.imageUrl}
        />
      ))}
    </div>
    
  )
}

export default PlacesToVisit
