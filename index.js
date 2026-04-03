const express = require("express");
const path = require("path");
const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname));
app.use(express.urlencoded({ extended: true }));
app.listen(4000, () => {
    console.log("Server active");
})
const mongoose = require('mongoose');
const Product = require('./product');
const productsToSave = [
    { name: 'Orange', price: 1.50, category: 'fruits' },
    { name: 'Milk', price: 2.99, category: 'dairy' },
    { name: 'Spinach', price: 1.00, category: 'veggies' },
    { name: 'Apple', price: 0.99, category: 'fruits' },
    { name: 'Cheese', price: 4.50, category: 'dairy' }
];
async function saveProduct() {
    try {
        const count = await Product.countDocuments();
        if (count === 0) {
            const data = await Product.insertMany(productsToSave);
            console.log("SUCCESS! Saved these items:");
        } else {
            console.log("Products already exist, skipping insert.");
        }
    }
    catch (e) {
        console.log("Error saving products:", e);
    }
}
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/farmhouse');
    console.log("CONNECTION OPEN!!!!");
    await saveProduct();
}
main();

app.get('/products', async (req, res) => {
    const products = await Product.find({})
    console.log(products)
    res.render("index", { products });
})
app.get('/products/new', async (req, res) => {
    res.render("new");
})
app.get('/products/:id', async (req, res) => {
    const { id } = req.params;
    const product = await Product.findById(id)
    res.render("show", { product });
})


app.post('/products', async (req, res) => {
    const { name, price, category } = req.body;
    const newProduct = new Product({ name, price, category });
    await newProduct.save();
    res.redirect('/products');
})

app.get('/products/:id/update', async (req, res) => {
    res.render("/update")
})
app.post('/products/:id/update', async (req, res) => {
    try {
        const { name, price, category } = req.body;
        await Product.updateMany({ name: name }, { price: price, category: category });
        res.redirect("/products");
    }
    catch (err) {
        console.log("Update failed:", err);
        res.send("Something went wrong");
    }

});

app.post('/products/:id/delete', async (req, res) => {
    const { id } = req.params;
    await Product.findByIdAndDelete(id);
    res.redirect('/products');
});
