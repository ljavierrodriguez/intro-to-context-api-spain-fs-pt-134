import React, { useCallback, useState } from 'react'
import { createContext } from 'react'

export const CartContext = createContext()

const CartProvider = ({ children }) => {

    const [cart, setCart] = useState([])

    const addToCart = useCallback((item) => {
        setCart((cart) => [...cart, item])
    }, [])

    return (
        <CartContext.Provider value={{ cart, addToCart }}> {/* value es un objeto con toda la informacion que quiero mantener de manera global */}
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider