const {initializeDatabase} = require("./db/db.connect");
//const fs = require("fs");
const Product = require("./models/product.models")
const Category = require("./models/category.models")
initializeDatabase();

//const jsonData = fs.readFileSync("product.json", "utf-8");
//const productData = JSON.parse(jsonData);

//function to seed bulk data to mongoDB

/* 
function seedData() {
    try{
        for(const data of productData) {
            const newProduct = new Product({
                title: data.title,
                author: data.author,
                category: data.category,
                rating: data.rating,
                description: data.description,
                price: data.price,
                discountedPrice: data.discountedPrice,
                isNewArrival: data.isNewArrival,
                inStock: data.inStock,
                imageUrl: data.imageUrl
            })

            newProduct.save();
        }
    }catch(error) {}
} 
*/

const express = require("express")
const app = express()

app.use(express.json())

const cors = require("cors");

const corsOptions = {
    origin: "*",
    credentials: true,
    optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

//function to get all products
async function getAllProducts() {
    try{
        const products = await Product.find().populate("category")
        return products
    }catch(error) {
        console.loh("error", error)
        throw error
    }
}

//API route to get all the products from DB
app.get("/api/products", async (req, res)=> {
    try{
        const allProducts = await getAllProducts()
        if (allProducts.length > 0) {
            res.status(200).json({
                data: {
                    products: allProducts
                }
            })
        } else {
            res.status(404).json({error: "No products found"})
        }
    }catch(error) {
        res.status(500).json({error: "Failed to fetch products"})
    }
})

//function to get a product by _id
async function getProductById(productId) {
    try{
        const getProduct = await Product.findById(productId).populate("category")
        console.log(getProduct)
        return getProduct
    }catch (error) {
        console.log(error)
        throw error
    }
}

//getProductById("6a34f7eb0b87b9520983b7d8")

//API route to get a product by _id
app.get("/api/products/:productId", async(req, res)=> {
    try{
        const productDetails = await getProductById(req.params.productId)
        if (productDetails) {
            res.status(200).json({
                data: {
                    product: productDetails
                }
            })
        } else {
            res.status(404).json({error: "Product not found"})
        }
    }catch(error){
        res.status(500).json({error: "Failed to fetch products"})
    }
})

const PORT = 7499
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})