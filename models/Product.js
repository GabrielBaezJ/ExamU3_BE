const mongoose = require('mongoose');

// Schema for individual product items
const productItemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    }
}, { _id: false });

// Main schema for the calculation
const productSchema = new mongoose.Schema({
    products: {
        type: [productItemSchema],
        required: true,
        validate: {
            validator: function(v) {
                return v.length === 5;
            },
            message: 'You must provide exactly 5 products'
        }
    },
    totalPrice: {
        type: Number,
        required: true,
        min: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Product', productSchema);
