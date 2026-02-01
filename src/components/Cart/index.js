import React, { Component } from 'react'
import Header from '../Header'
import './index.css'
import {useState} from 'react'
import {CartContext} from '../../context/CartContext'

const Cart = () => {
  const [address, setAddress] = useState('')
  const [ordered, setOrdered] = useState(false)

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList, removeFromCart, clearCart} = value
        const total = cartList.reduce(
          (sum, i) => sum + i.price * i.quantity,
          0,
        )

        if (ordered) return <h1>Order Placed ✅</h1>

        return (
          <>
            <Header />
            {cartList.length === 0 ? (
              <h1>Cart Empty</h1>
            ) : (
              <>
                <ul>
                  {cartList.map(i => (
                    <li key={i.id}>
                      {i.title} × {i.quantity}
                      <button onClick={() => removeFromCart(i.id)}>
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>

                <h2>Total: Rs {total}</h2>

                <textarea
                  placeholder="Delivery Address"
                  onChange={e => setAddress(e.target.value)}
                />

                <button
                  disabled={!address}
                  onClick={() => {
                    setOrdered(true)
                    clearCart()
                  }}
                >
                  PLACE ORDER (COD)
                </button>
              </>
            )}
          </>
        )
      }}
    </CartContext.Consumer>
  )
}

export default Cart


