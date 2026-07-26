const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);
app.get("/", (req, res) => {
    res.send("TravelGo API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
const packageRoutes=require("./routes/packageRoutes");

app.use("/api/packages",packageRoutes);
const bookingRoutes = require("./routes/bookingRoutes");

app.use("/api/bookings", bookingRoutes);