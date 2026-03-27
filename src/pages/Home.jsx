import React, { useContext } from 'react'
import { CartContext } from '../context/CartProvider'

const Home = () => {

    const { addToCart } = useContext(CartContext)

    return (
        <div>
            <p>Home</p>
            <div className='d-flex justify-content-between m-1'>
                <span>Product 1 $150</span>
                <button className='btn btn-success btn-sm' onClick={() => addToCart({ id: 1, precio: 150, cantidad: 1 })}>Add to Cart</button>
            </div>
            <div className='d-flex justify-content-between m-1'>
                <span>Product 2 $30</span>
                <button className='btn btn-success btn-sm' onClick={() => addToCart({ id: 2, precio: 30, cantidad: 1 })}>Add to Cart</button>
            </div>
        </div>
    )
}

export default Home