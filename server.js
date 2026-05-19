const express = require('express');
const app = express();

const mongoose = require('mongoose');
require('dotenv').config();
const PORT = process.env.PORT;

app.use(express.json());
















app.listen(PORT, () => {
    console.log(`Runnging on localhost: ${PORT}`)
});