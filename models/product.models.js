const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    title : {
        type: String,
        required: true,
    },
    author: {
        type: String,
        required: true,
    },
    category: {type: mongoose.Schema.Types.ObjectId, ref: "Category"},
    rating: {
        type: Number,
        default: 0
    },
    description: {
        type: [String]
    },
    price: {
        type: Number
    },
    discountedPrice: {
        type: Number
    },
    isNewArrival: {
        type: Boolean
    },
    inStock: {
        type: String
    },
    imageUrl: {
        type: String
    }
}, {
    timestamps: true,
})

const Product = mongoose.model("Product", productSchema);

module.exports = Product;