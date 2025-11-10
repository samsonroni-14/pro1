const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function getClientToken() {
	let token = localStorage.getItem('client_token')
	if (!token) {
		token = crypto.randomUUID()
		localStorage.setItem('client_token', token)
	}
	return token
}

export async function api(path, opts = {}) {
	const headers = new Headers(opts.headers || {})
	headers.set('Content-Type', 'application/json')
	headers.set('x-client-token', getClientToken())
	const res = await fetch(`${BASE_URL}${path}`, {
		method: opts.method || 'GET',
		headers,
		body: opts.body ? JSON.stringify(opts.body) : undefined
	})
	if (!res.ok) {
		const txt = await res.text()
		throw new Error(`API ${res.status}: ${txt}`)
	}
	return res.json()
}

export const productApi = {
	async list(query) {
		const params = new URLSearchParams(query || {}).toString()
		return api(`/api/products${params ? `?${params}` : ''}`)
	},
	async get(id) {
		return api(`/api/products/${id}`)
	}
}

