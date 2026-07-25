const express = require("express");
const cors = require("cors");
require("dotenv").config();
const aiRoutes = require("./routes/aiRoutes");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const progressRoutes = require("./routes/progressRoutes");
const adminRoutes = require("./routes/adminRoutes");


// CONNECT DATABASE

connectDB();

// CREATE EXPRESS APP

const app = express();
app.set("trust proxy", true);

// MIDDLEWARE

app.use(cors());
app.use(express.json());

// API ROUTES

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

app.use("/api/progress", progressRoutes);

app.use("/api/ai", aiRoutes);
// HOME ROUTE

app.get("/", (req, res) => {
    res.json({
        message: "DSA Crash Course Backend is running 🚀",
    });
});

// HEALTH CHECK

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is healthy",
    });
});

// START SERVER

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
