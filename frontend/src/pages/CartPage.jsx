import { useCart } from '../cart/CartContext.jsx'

export default function CartPage() {
	const { items, totalItems, totalPrice, updateQty, clearCart } = useCart()
	return (
		<div>
			<h2>Your Cart</h2>
			{items.length === 0 ? (
				<p>Your cart is empty.</p>
			) : (
				<>
					<table className="cart-table">
						<thead>
							<tr>
								<th>Item</th>
								<th>Price</th>
								<th>Qty</th>
								<th>Subtotal</th>
							</tr>
						</thead>
						<tbody>
							{items.map(({ product, quantity }) => (
								<tr key={product._id}>
									<td>{product.title}</td>
									<td>${product.price.toFixed(2)}</td>
									<td>
										<input
											type="number"
											min="0"
											value={quantity}
											onChange={(e) =>
												updateQty(product._id, parseInt(e.target.value || '0', 10))
											}
											style={{ width: 70 }}
										/>
									</td>
									<td>${(product.price * quantity).toFixed(2)}</td>
								</tr>
							))}
						</tbody>
					</table>
					<div className="cart-summary">
						<div>Items: {totalItems}</div>
						<div>Total: ${totalPrice.toFixed(2)}</div>
					</div>
					<div className="row">
						<button onClick={clearCart} className="secondary">Clear Cart</button>
						<button disabled>Checkout (demo)</button>
					</div>
				</>
			)}
		</div>
	)
}

