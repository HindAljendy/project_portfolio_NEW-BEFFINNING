import React from 'react'
import './PricingCard.css'
import { Link } from 'react-router-dom'

const PricingCard = ({type , price ,days ,pages  }) => {
  return (
    <div className='card'>
      <h3>-{type}-</h3>
      <span className='bar'></span>
      <p className='price'>{price}</p>
      <p>-{days} Days-</p>
      <p>-{pages} Pages-</p>
      <p>-Featured-</p>
      <p>-Responsive Design-</p>
      <div className='button-card'>
        <Link className="btn" to="/contact">PURCHASE NOW</Link>
      </div>
    </div>
  )
}
export default PricingCard