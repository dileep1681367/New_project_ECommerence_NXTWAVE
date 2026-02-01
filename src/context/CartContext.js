import React, {createContext, Component} from 'react'

export const CartContext = createContext()

class CartProvider extends Component {
  state = {cartList: []}

  addToCart = product => {
    this.setState(prev => {
      const existing = prev.cartList.find(i => i.id === product.id)

      if (existing) {
        return {
          cartList: prev.cartList.map(i =>
            i.id === product.id
              ? {...i, quantity: i.quantity + product.quantity}
              : i,
          ),
        }
      }
      return {cartList: [...prev.cartList, product]}
    })
  }

  removeFromCart = id => {
    this.setState(prev => ({
      cartList: prev.cartList.filter(i => i.id !== id),
    }))
  }

  clearCart = () => {
    this.setState({cartList: []})
  }

  render() {
    return (
      <CartContext.Provider
        value={{
          cartList: this.state.cartList,
          addToCart: this.addToCart,
          removeFromCart: this.removeFromCart,
          clearCart: this.clearCart,
        }}
      >
        {this.props.children}
      </CartContext.Provider>
    )
  }
}

export default CartProvider
