const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecommerce';

const productSchema = new mongoose.Schema({
	title: String,
	description: String,
	price: Number,
	imageUrl: String,
	category: String,
	stock: Number
});
const Product = mongoose.model('Product', productSchema);

async function run() {
	await mongoose.connect(mongoUri);
	console.log('Connected to MongoDB');
	await Product.deleteMany({});
	await Product.insertMany([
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
	]);
	console.log('Seeded products');
	await mongoose.disconnect();
}

run().catch((e) => {
	console.error(e);
	process.exit(1);
});

