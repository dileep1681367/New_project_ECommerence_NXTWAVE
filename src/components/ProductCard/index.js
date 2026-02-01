import {Link} from 'react-router-dom'
import './index.css'
import {CartContext} from '../../context/CartContext'
import React, { Component } from 'react'
const ProductCard = props => {
  const {productData} = props
  const {title, brand, imageUrl, rating, price, id} = productData

  return (
    
    <li className="product-item">
      <Link to={`/products/${id}`}>
        <img src={imageUrl} alt="product" className="thumbnail" />
      </Link>

      <h1 className="title">{title}</h1>
      <p className="brand">by {brand}</p>
      <div className="product-details">
        <p className="price">Rs {price}/-</p>
        <div className="rating-container">
          <p className="rating">{rating}</p>
          <img
            src="https://assets.ccbp.in/frontend/react-js/star-img.png"
            alt="star"
            className="star"
          />
        </div>
      </div>
      <CartContext.Consumer>
  {value => {
    const {addToCart} = value

    return (
      <button
        onClick={() =>
          addToCart({...productData, quantity: 1})
        }
      >
        ADD TO CART
      </button>
    )
  }}
</CartContext.Consumer>
    </li>

  )

}
export default ProductCard


