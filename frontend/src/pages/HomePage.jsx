import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { productApi } from '../lib/api.js'
import { useCart } from '../cart/CartContext.jsx'

export default function HomePage() {
	const [products, setProducts] = useState([])
	const [query, setQuery] = useState('')
	const { addToCart } = useCart()

	useEffect(() => {
		productApi.list().then(setProducts)
	}, [])

	function filtered() {
		const q = query.trim().toLowerCase()
		if (!q) return products
		return products.filter((p) => p.title.toLowerCase().includes(q))
	}

	return (
		<div>
			<div className="toolbar">
				<input
					placeholder="Search products..."
					value={query}
					onChange={(e) => setQuery(e.target.value)}
				/>
			</div>
			<div className="grid">
				{filtered().map((p) => (
					<div key={p._id} className="card">
						<Link to={`/product/${p._id}`}>
							<img src={p.imageUrl} alt={p.title} />
							<h3>{p.title}</h3>
						</Link>
						<p className="muted">${p.price.toFixed(2)}</p>
						<button onClick={() => addToCart(p._id, 1)}>Add to Cart</button>
					</div>
				))}
			</div>
		</div>
	)
}

