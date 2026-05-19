const express = require('express');
const router = express.Router();

const Product = require('../models/Product');

router.post("/api/products", async (req, res) => {
    try{
        const newProduct = await Product.create(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        console.error("Error creating new product", error);

        res.status(400).json({
            message: error.message
        })
    }
})

router.get("/api/products/:id", async (req, res) => {
    try {
        const result = await Product.findById(req.params.id);
        res.json(result);
    } catch (error) {
        console.error("Error locating product by id", error);

        res.status(404).json({
            message: error.message    
        })
    }
})

router.put("/api/products/:id", async (req, res) => {
    try {
        const updateProduct = await Product.findByIdAndUpdate(req.params.id, req.body, {returnDocument: 'after'});
        res.json(updateProduct);
    } catch (error) {
        console.error("Failed to update product", error);

        res.status(404).json({
            message: error.message
        })
    }
})






module.exports = router;