import React, { useContext } from 'react'
import { CartContext } from '../context/CartProvider'

const Products = () => {

    const { addToCart } = useContext(CartContext)

    return (
        <div>
            <p>Products</p>
            <div className='d-flex justify-content-between m-1'>
                <span>Product 10 $120</span>
                <button className='btn btn-success btn-sm' onClick={() => addToCart({ id: 10, precio: 120, cantidad: 1 })}>Add to Cart</button>
            </div>
            <div className='d-flex justify-content-between m-1'>
                <span>Product 12 $80</span>
                <button className='btn btn-success btn-sm' onClick={() => addToCart({ id: 12, precio: 80, cantidad: 1 })}>Add to Cart</button>
            </div>
        </div>
    )
}

export default Products