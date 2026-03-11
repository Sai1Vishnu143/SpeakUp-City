const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

require("./config/db");

const authRoutes = require("./routes/authRoutes");
const issueRoutes = require("./routes/issueRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Static files
app.use(express.static("public"));
app.use(express.static("views"));

// Routes
app.use("/auth", authRoutes);
app.use("/issues", issueRoutes);

// Default route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views/login.html"));
});

// Server start
app.listen(3000, () => {
    console.log("🚀 Server running at http://localhost:3000");
});