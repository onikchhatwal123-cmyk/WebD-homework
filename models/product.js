const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    productName:{ type: String, required: true },
    category: { type: String, required: true },
    company: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true }
});

// models
module.exports = mongoose.model('Product', ProductSchema, 'mirai');
