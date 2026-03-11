const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema({
    title: String,
    description: String,
    category: String,
    image: String,
    status: {
        type: String,
        default: "Pending"
    },
    reportedBy: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Issue", issueSchema);