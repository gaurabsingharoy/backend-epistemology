const {initializeDatabase} = require("./db/db.connect");
const fs = require("fs");
const User = require("./models/user.models")
const Address = require("./models/address.models")
const Product = require("./models/product.models")
const Category = require("./models/category.models")
initializeDatabase();

//const jsonData = fs.readFileSync("address.json", "utf-8");
//const addresstData = JSON.parse(jsonData);

//const jsonData = fs.readFileSync("user.json", "utf-8");
//const userData = JSON.parse(jsonData)

//function to seed bulk address data to mongoDB
/*
function seedDataAddress() {
    try{
        for(const data of addresstData) {
            const newAddress = new Address({
                user: data.user,
                firstName: data.firstName,
                lastName: data.secondName,
                address1: data.address1,
                address2: data.address2,
                city: data.city,
                state: data.state,
                country: data.country,
                pin: data.pin,
                phone: data.phone,
                isDefault: data.isDefault
            })

            newAddress.save();
        }
    }catch(error) {}
} 

seedDataAddress();
*/

//function to seed bulk user data to mongoDB
/*
function seedUserData() {
    try{
        for(const data of userData) {
            const newUser = new User({
                name: data.name,
                username: data.username,
                email: data.email,
                city: data.city,
                state: data.state,
                country: data.country
            })

            newUser.save();
        }
    }catch(error) {}
}

seedUserData();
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
        console.log("error", error)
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
        console.log("error", error)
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

//function to get all categories from DB
async function getAllCategories() {
    try{
        const category = await Category.find()
        return category
    }catch(error) {
        console.log("error", error)
        throw error
    }
}

//API route to get all category
app.get("/api/categories", async(req, res)=> {
    try{
        const allCategories = await getAllCategories()
        if (category) {
            res.status(200).json({
                data: {
                    categories: allCategories
                }
            })
        } else {
            res.status(404).json({error: "No categories to fetch"})
        }
    }catch(error) {
        res.status(500).json({error: "Failed to fetch categories"})
    }
})

//function to get categories by Id
async function getCategoryById(categoryId) {
    try {
        const categoryDetails = await Category.findById(categoryId)
        return category
    }catch(error) {
        console.log("error", error)
        throw error
    }
}

//API route to get category by Id from the DB
app.get("/api/categories/:categoryId", async(req, res)=> {
    try{
        const getCategory = await getCategoryById(req.params.categoryId)
        if (getCategory) {
            res.status(200).json({
                data: {
                    category: getCategory
                }
            })
        } else {
            res.status(404).json({error: "Requested category not found"})
        }
    }catch(error) {
        res.status(500).json({error: "Failed to fetch requested category"})
    }
})

//function to get all addresses
async function getAllAddresses() {
    try{
        const allAddresses = await Address.find()
        return allAddresses
    }catch(error){
        console.log(error)
        throw error
    }
}

//API route to fetch all addresses from DB
app.get("/api/addresses", async(req, res)=>{
    try{
        const getAddresses = await getAllAddresses()
        if(getAddresses) {
            res.status(200).json({
                data: {
                    addresses: getAddresses
                }
            })
        } else {
            res.status(404).json({error: "No address to be fetched"})
        }
    }catch(error){
        res.status(500).json({error: "Failed to fetch addresses"})
    }
})

//function to get address by Id
async function getAddressById(addressId) {
    try{
        const getAddress = await Address.findById(addressId).populate("user")
        return getAddress
    }catch(error) {
        console.log(error)
        throw error
    }
} 

//API route to get address by Id from DB
app.get("/api/addresses/:addressId", async(req, res)=>{
    try{
        const addressDetails = await getAddressById(req.params.addressId)
        if(addressDetails) {
            res.status(200).json({
                data: {
                    address: addressDetails
                }
            })
        } else {
            res.status(404).json({error: "Requested address not found"})
        }
    }catch(error) {
        res.status(500).json({error: "Failed to fetch requested address"})
    }
})

//function to update address by Id
async function updateAddressById(addressId, dataToUpdate) {
    try{
        const addressToUpdate = await Address.findByIdAndUpdate(addressId, dataToUpdate, {new: true})
        return addressToUpdate
    }catch(error) {
        console.log(error)
        throw error
    }
}

//API route to update address by Id
app.post("/api/address/:addressId", async(req, res)=> {
    try{
        const updatedAddress = await updateAddressById(req.params.addressId, req.body)
        if(updatedAddress) {
            res.status(200).json({message: "Address updated successfully"})
        } else {
            res.status(404).json({error: "Requested address not found"})
        }
    }catch(error){
        res.status(500).json({error: "Failed to update requested address"})
    }
})

//function to update isDefault of address by Id
async function updateDefaultAddressById(addressId) {
    try {
        // Reset isDefault on all entries in the collection
        await Address.updateMany(
            {}, // Empty filter to match all documents
            { $set: { isDefault: false } } 
        )

        // Update the specific document with its new data
        const defaultAddress = await Address.findByIdAndUpdate(
            addressId, 
            { $set: { isDefault: true } },
            { new: true }
        )

        return defaultAddress

    } catch (error) {
        throw error
    }
}

//API route to update isDefault key of address by Id
app.post("/api/address/setDefault/:addressId", async(req, res)=>{
    try{
        const updatedDefaultAddress = await updateDefaultAddressById(req.params.addressId)
        if(updatedDefaultAddress){
            res.status(200).json({message: "Address set to default successfully"})
        } else {
            res.status(404).json({error: "Requested address not found"})
        }
    }catch(error){
        res.status(500).json({error: "Failed to set requested address as default"})
    }
})

//function to create new address
async function createNewAddress(newAddress) {
    try{
        const address = new Address(newAddress)
        const saveAddress = await address.save()
        return saveAddress
    }catch(error) {
        console.log(error)
        throw error
    }
}

//API route to create new address
app.post("/api/address/", async(req, res)=> {
    try{
        const savedAddress = await createNewAddress(req.body)
        res.status(201).json({message: "Address added successfuly", address: savedAddress})
    }catch(error) {
        res.status(500).json({error: "Failed to add address"})
    }
})

//function to delete address by Id
async function deleteAddressById(addressId) {
    try{
        const addressToDelete = await Address.findByIdAndDelete(addressId)
        return addressToDelete
    }catch(error) {
        console.log("Error deleting address", error)
    }
}

//API route to delete address by Id
app.delete("/api/address/:addressId", async(req, res)=> {
    try{
        const deleteAddress = await deleteAddressById(req.params.addressId)
        res.status(200).json({message: "Address deleted successfully"})
    }catch(error) {
        console.log("Error deleting address data", error)
        throw error
    }
})

const PORT = 7499
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})