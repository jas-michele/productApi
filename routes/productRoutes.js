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

module.exports = router;