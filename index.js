const dns = require('node:dns');
dns.setServers(['1.1.1.1']);

const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.port || 3000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Atlas Database Connected');

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Atlas connection failed:', err.message);
        process.exitCode = 1;
    });
