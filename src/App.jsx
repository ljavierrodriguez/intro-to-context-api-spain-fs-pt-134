import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import Menu from './components/Menu'

const App = () => {
    return (
        <BrowserRouter>
            <Menu />
            <Routes>
                <Route path="/products" element={<Products />} />
                <Route path="/" element={<Home />} />
                <Route path="*" element={<h1>404 Not Found</h1>} />
            </Routes>
        </BrowserRouter>
    )
}

export default App