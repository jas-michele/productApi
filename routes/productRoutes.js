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

router.delete("/api/products/:id", async (req, res) => {
    try {
        const deleteProduct = await Product.findByIdAndDelete(req.params.id)

        res.sendStatus(204)
    } catch (error) {
        console.error('Error deleting book', error);

        res.status(404).json({
            message: error.message
        })
    }
});

router.get("/api/products", async (req, res) => {
    try {
        const {
            category,
            minPrice,
            maxPrice,
            sortBy,
            page = 1,
            limit = 10
        } = req.query;

        const query = {};

        if (category) {
            query.category = category;
        }

        if (minPrice || maxPrice) {
            query.price = {};

            if (minPrice) {
                query.price.$gte = Number(minPrice);
            }

            if (maxPrice) {
                query.price.$lte = Number(maxPrice)
            }
        }

        let sortOption = {};

        if (sortBy === "price_asc") {
            sortOption.price = 1;
        } else if (sortBy === "price_desc") {
            sortOption.price = -1;
        }

        const prdcts = await Product.find(query)
            .select("name description price category inStock")
            .sort(sortOption)
            .skip((Number(page) - 1) * Number(limit))
            .limit(Number(limit))

            res.json(prdcts) 

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
})





module.exports = router;