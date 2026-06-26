import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar(){
    const { cart } = useCart()
    return (
            <>
            <nav className="navbar">
                <h2>Urban store</h2>

                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/beauty">Beauty Products</Link>
                    <Link to="/cart">Cart {cart.length}</Link>
                </div>
            </nav>
            </>
    )
}