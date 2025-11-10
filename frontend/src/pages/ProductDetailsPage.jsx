import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { productApi } from '../lib/api.js'
import { useCart } from '../cart/CartContext.jsx'

export default function ProductDetailsPage() {
	const { id } = useParams()
	const [product, setProduct] = useState(null)
	const [qty, setQty] = useState(1)
	const { addToCart } = useCart()

	useEffect(() => {
		productApi.get(id).then(setProduct)
	}, [id])

	if (!product) return <p>Loading...</p>

	return (
		<div className="details">
			<img src={product.imageUrl} alt={product.title} />
			<div className="details-info">
				<h2>{product.title}</h2>
				<p className="muted">${product.price.toFixed(2)}</p>
				<p>{product.description}</p>
				<div className="row">
					<input
						type="number"
						min="1"
						value={qty}
						onChange={(e) => setQty(parseInt(e.target.value || '1', 10))}
						style={{ width: 80 }}
					/>
					<button onClick={() => addToCart(product._id, qty)}>Add to Cart</button>
				</div>
			</div>
		</div>
	)
}

