const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Test Route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to DharoHive API 🚀"
    });
});

module.exports = app;