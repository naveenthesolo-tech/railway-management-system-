const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/railway_db");
        console.log("MongoDB Connected");
    } catch (err) {
        console.log("Database connection failed:", err.message);
        process.exit(1);
    }
};

module.exports = connectDB;
