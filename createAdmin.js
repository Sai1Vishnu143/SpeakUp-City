const bcrypt   = require("bcrypt");
const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/speakupcity");

mongoose.connection.once("open", async () => {
    console.log("✅ Connected to MongoDB");

    const hashedPassword = await bcrypt.hash("admin123", 10);

    // Remove old admin if exists
    await mongoose.connection.db.collection("users").deleteOne({ email: "admin@speakupcity.com" });

    // Insert fresh admin with hashed password
    await mongoose.connection.db.collection("users").insertOne({
        name      : "Admin",
        email     : "admin@speakupcity.com",
        password  : hashedPassword,
        role      : "admin",
        createdAt : new Date()
    });

    console.log("🎉 Admin user created successfully!");
    console.log("📧 Email   : 24r01a66p0@cmrithyderabad.edu.in.com");
    console.log("🔑 Password: 123456");
    console.log("🛡️  Role    : admin");

    mongoose.connection.close();
    process.exit();
});

mongoose.connection.on("error", (err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
});
