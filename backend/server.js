const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");
const connectDB = require("./db");

const authRoutes = require("./routes/auth");
const trainRoutes = require("./routes/trains");
const bookingRoutes = require("./routes/booking");

const app = express();

// Connect to MongoDB
connectDB();

app.use(cors());
app.use(bodyParser.json());

// Serve static files from parent directory (frontend)
app.use(express.static(path.join(__dirname, "..")));

app.use("/api/auth", authRoutes);
app.use("/api/trains", trainRoutes);
app.use("/api/book", bookingRoutes);
app.use("/api/bookings", bookingRoutes);

// Serve index.html for root route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "index.html"));
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
