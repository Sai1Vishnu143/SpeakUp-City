const express  = require("express");
const router   = express.Router();
const bcrypt   = require("bcrypt");
const User     = require("../models/User");

const SALT_ROUNDS = 10;

// ─────────────────────────────────────────
//  REGISTER  –  hashes password before save
// ─────────────────────────────────────────
router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // 1. Check if email already exists
        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });
        }

        // 2. Hash the password
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        // 3. Save new user with hashed password
        const user = new User({
            name,
            email,
            password: hashedPassword,
            role: "user"   // default role – never allow role to come from req.body
        });

        await user.save();

        res.json({ success: true, message: "Registration successful" });

    } catch (err) {
        console.error("Register error:", err);
        res.status(500).json({ success: false, message: "Registration failed" });
    }
});

// ─────────────────────────────────────────
//  LOGIN  –  compares with bcrypt hash
// ─────────────────────────────────────────
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Find user by email only
        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "Invalid email or password" });
        }

        // 2. Compare submitted password against stored hash
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Invalid email or password" });
        }

        // 3. Success – return role (never return the password hash)
        res.json({
            success : true,
            role    : user.role,
            name    : user.name
        });

    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

module.exports = router;