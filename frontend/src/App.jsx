import { Routes, Route, Link } from 'react-router-dom'
import { CartProvider, useCart } from './cart/CartContext.jsx'
import HomePage from './pages/HomePage.jsx'
import ProductDetailsPage from './pages/ProductDetailsPage.jsx'
import CartPage from './pages/CartPage.jsx'

function NavBar() {
	const { totalItems } = useCart()
	return (
		<header className="container">
			<nav className="nav">
				<Link to="/" className="brand">Shop</Link>
				<div className="links">
					<Link to="/">Products</Link>
					<Link to="/cart">Cart ({totalItems})</Link>
				</div>
			</nav>
		</header>
	)
}

export default function App() {
	return (
		<CartProvider>
			<NavBar />
			<main className="container">
				<Routes>
					<Route path="/" element={<HomePage />} />
					<Route path="/product/:id" element={<ProductDetailsPage />} />
					<Route path="/cart" element={<CartPage />} />
				</Routes>
			</main>
		</CartProvider>
	)
}

