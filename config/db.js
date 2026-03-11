const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://SaiVishnu143:<db_password>@cluster0.7iqezr1.mongodb.net/?appName=Cluster0", {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

mongoose.connection
    .once("open", () => console.log("✅ MongoDB Connected"))
    .on("error", err => console.log("❌ MongoDB Error:", err));