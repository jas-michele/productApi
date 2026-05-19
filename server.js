const express = require('express');
const app = express();

const mongoose = require('mongoose');
require('dotenv').config();
require("./config/connection")
const PORT = process.env.PORT;
const productRoutes = require('./routes/productRoutes');

app.use(express.json());


app.use("/", productRoutes);

app.get("/", productRoutes);

app.put("/", productRoutes);

app.delete("/", productRoutes);
app.get("/", (req, res) => {
    res.send("testing...")
})






app.listen(PORT, () => {
    console.log(`Runnging on localhost: ${PORT}`)
});