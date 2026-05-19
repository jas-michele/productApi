const express = require('express');
const router = express.Router();

const Product = require('../models/Product');

router.post("/api/products", async (req, res) => {
    try{
        const newProduct = await Product.create(req.body);
        res.status(201).json(newProduct);
    }
})