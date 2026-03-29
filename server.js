const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use('/images', express.static('images'));
app.use(express.json());

// ✅ LOCAL MongoDB connection (IMPORTANT)
mongoose.connect("mongodb://127.0.0.1:27017/cleanmart")
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

// 👉 Schemas
const userSchema = new mongoose.Schema({
  username: String,
  password: String
});

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  images: [String]
});

const cartSchema = new mongoose.Schema({
  product: String,
  price: Number
});

// 👉 Models
const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);
const Cart = mongoose.model('Cart', cartSchema);

// 👉 Signup
app.post('/signup', async (req, res) => {
  try {
    await new User(req.body).save();
    res.json({ msg: 'Registered' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 Login
app.post('/login', async (req, res) => {
  try {
    const user = await User.findOne(req.body);
    res.json(user ? { msg: 'Login success' } : { msg: 'Invalid credentials' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 Get products
app.get('/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 Add product (Admin)
app.post('/add-product', async (req, res) => {
  try {
    await new Product(req.body).save();
    res.json({ msg: 'Product added' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 Add to cart
app.post('/cart', async (req, res) => {
  try {
    await new Cart(req.body).save();
    res.json({ msg: 'Added to cart' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 Get cart
app.get('/cart', async (req, res) => {
  try {
    const items = await Cart.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 Clear cart
app.delete('/cart', async (req, res) => {
  try {
    await Cart.deleteMany();
    res.json({ msg: 'Cart cleared' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 Server start
app.listen(5001, () => {
  console.log('Server running on http://localhost:5001');
});