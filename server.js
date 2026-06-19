const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware to parse incoming JSON payloads
app.use(express.json());

// Requirement 4: Request Logging Middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} to ${req.url}`);
    next();
});

// Connect Routes
const bookRoutes = require('./routes/books');
app.use('/api/books', bookRoutes);

// Requirement 4: Global Error Handler for Invalid Routes
app.use((req, res, next) => {
    res.status(404).json({ error: "Route not found" });
});

// Connect to MongoDB and Start Server
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully"); // This will confirm it worked
        app.listen(process.env.PORT || 5000, () => {
            console.log(`Server running on port ${process.env.PORT || 5000}`);
        });
    })
    .catch((err) => {
        console.error("!!! MongoDB Connection Error !!!");
        console.error(err); // This will print out exactly WHY it cannot connect
    });
    