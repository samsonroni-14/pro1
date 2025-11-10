const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { v4: uuidv4 } = require('nanoid');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// DB connection
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecommerce';
mongoose
	.connect(mongoUri)
	.then(() => {
		console.log('Connected to MongoDB');
	})
	.catch((err) => {
		console.error('MongoDB connection error:', err);
	});

// Models
const productSchema = new mongoose.Schema(
	{
		title: { type: String, required: true },
		description: { type: String, required: true },
		price: { type: Number, required: true, min: 0 },
		imageUrl: { type: String, required: true },
		category: { type: String, default: 'general' },
		stock: { type: Number, default: 0 }
	},
	{ timestamps: true }
);

const Product = mongoose.model('Product', productSchema);

// In-memory cart storage (per client token)
const clientTokenToCart = new Map();

function getClientToken(req, res) {
	let token = req.header('x-client-token');
	if (!token) {
		token = uuidv4();
		res.set('x-client-token', token);
	}
	return token;
}

function getCart(token) {
	if (!clientTokenToCart.has(token)) {
		clientTokenToCart.set(token, new Map());
	}
	return clientTokenToCart.get(token);
}

// Routes
app.get('/api/health', (req, res) => {
	return res.json({ ok: true, time: new Date().toISOString() });
});

// Products
app.get('/api/products', async (req, res) => {
	try {
		const { q, category } = req.query;
		const filter = {};
		if (category) filter.category = category;
		if (q) filter.title = { $regex: new RegExp(String(q), 'i') };
		const products = await Product.find(filter).sort({ createdAt: -1 }).lean();
		return res.json(products);
	} catch (err) {
		console.error(err);
		return res.status(500).json({ error: 'Failed to fetch products' });
	}
});

app.get('/api/products/:id', async (req, res) => {
	try {
		const product = await Product.findById(req.params.id).lean();
		if (!product) return res.status(404).json({ error: 'Not found' });
		return res.json(product);
	} catch (err) {
		return res.status(400).json({ error: 'Invalid id' });
	}
});

app.post('/api/products', async (req, res) => {
	try {
		const created = await Product.create(req.body);
		return res.status(201).json(created);
	} catch (err) {
		return res.status(400).json({ error: 'Invalid product payload', details: err.message });
	}
});

// Cart
app.get('/api/cart', async (req, res) => {
	const token = getClientToken(req, res);
	const cart = getCart(token);
	const items = [];
	for (const [productId, quantity] of cart.entries()) {
		const product = await Product.findById(productId).lean();
		if (product) items.push({ product, quantity });
	}
	return res.json({ items });
});

app.post('/api/cart/add', async (req, res) => {
	const token = getClientToken(req, res);
	const { productId, quantity } = req.body || {};
	if (!productId || !Number.isFinite(quantity) || quantity <= 0) {
		return res.status(400).json({ error: 'productId and positive quantity required' });
	}
	const product = await Product.findById(productId).lean();
	if (!product) return res.status(404).json({ error: 'Product not found' });
	const cart = getCart(token);
	const prev = cart.get(productId) || 0;
	cart.set(productId, prev + quantity);
	return res.json({ ok: true });
});

app.post('/api/cart/update', (req, res) => {
	const token = getClientToken(req, res);
	const { productId, quantity } = req.body || {};
	if (!productId || !Number.isFinite(quantity) || quantity < 0) {
		return res.status(400).json({ error: 'productId and non-negative quantity required' });
	}
	const cart = getCart(token);
	if (quantity === 0) cart.delete(productId);
	else cart.set(productId, quantity);
	return res.json({ ok: true });
});

app.post('/api/cart/clear', (req, res) => {
	const token = getClientToken(req, res);
	clientTokenToCart.set(token, new Map());
	return res.json({ ok: true });
});

// Seed route (dev convenience)
app.post('/api/dev/seed', async (_req, res) => {
	const sample = [
		{
			title: 'Wireless Headphones',
			description: 'Noise-cancelling over-ear headphones with 30h battery.',
			price: 99.99,
			imageUrl: 'https://picsum.photos/seed/phones/600/400',
			category: 'electronics',
			stock: 25
		},
		{
			title: 'Coffee Maker',
			description: 'Programmable drip coffee maker with reusable filter.',
			price: 49.5,
			imageUrl: 'https://picsum.photos/seed/coffee/600/400',
			category: 'home',
			stock: 40
		},
		{
			title: 'Running Shoes',
			description: 'Lightweight breathable shoes for daily runs.',
			price: 79.0,
			imageUrl: 'https://picsum.photos/seed/shoes/600/400',
			category: 'fashion',
			stock: 60
		}
	];
	await Product.deleteMany({});
	await Product.insertMany(sample);
	return res.json({ ok: true, inserted: sample.length });
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
	console.log(`API listening on http://localhost:${port}`);
});

