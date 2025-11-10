import React, { createContext, useContext, useMemo, useState, useEffect } from 'react'
import { api } from '../lib/api.js'

const CartContext = createContext(null)

export function CartProvider({ children }) {
	const [items, setItems] = useState([])

	async function refresh() {
		const data = await api('/api/cart')
		setItems(data.items || [])
	}

	useEffect(() => {
		refresh()
	}, [])

	const totalItems = useMemo(
		() => items.reduce((sum, i) => sum + i.quantity, 0),
		[items]
	)
	const totalPrice = useMemo(
		() => items.reduce((sum, i) => sum + i.quantity * i.product.price, 0),
		[items]
	)

	async function addToCart(productId, quantity = 1) {
		await api('/api/cart/add', {
			method: 'POST',
			body: { productId, quantity }
		})
		await refresh()
	}

	async function updateQty(productId, quantity) {
		await api('/api/cart/update', {
			method: 'POST',
			body: { productId, quantity }
		})
		await refresh()
	}

	async function clearCart() {
		await api('/api/cart/clear', { method: 'POST' })
		await refresh()
	}

	const value = {
		items,
		totalItems,
		totalPrice,
		addToCart,
		updateQty,
		clearCart
	}
	return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
	const ctx = useContext(CartContext)
	if (!ctx) throw new Error('useCart must be used within CartProvider')
	return ctx
}

