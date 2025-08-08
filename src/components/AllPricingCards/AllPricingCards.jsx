import React from 'react'
import './AllPricingCards.css'
import PricingCard from './../PricingCard/PricingCard'

const AllPricingCards = () => {
  return (
    <div className='all-pricing-cards'>
      <div className="cards-container">
        <PricingCard
          type="Basic"
          price="100$"
          days="3"
          pages="3"
        />
        <PricingCard
          type="Premium"
          price="200$"
          days="2"
          pages="5"
        />
        <PricingCard
          type="Business"
          price="300$"
          days="5"
          pages="8"
        />
      </div>
    </div>
  )
}

export default AllPricingCards