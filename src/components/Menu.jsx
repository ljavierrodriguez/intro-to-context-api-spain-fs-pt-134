import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartProvider'
import { AuthContext } from '../context/AuthProvider'

const Menu = () => {

    const { cart } = useContext(CartContext)
    const { user, login, logout } = useContext(AuthContext)

    return (
        <ul className="nav justify-content-center">
            <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/products">Products</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/products">Cart ({cart.length})</Link>
            </li>
            {!!user ? 
            (
                <li className='nav-item'>{user?.email}</li>
            ):(
                <li className="nav-item">
                    <button onClick={login}>login</button>
                </li>
            )}
        </ul>
    )
}

export default Menu