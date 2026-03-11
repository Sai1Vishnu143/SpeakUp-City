const express = require("express");
const router = express.Router();
const Issue = require("../models/Issue");
const multer = require("multer");

// Multer config
const storage = multer.diskStorage({
    destination: "public/uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "_" + file.originalname);
    }
});

const upload = multer({ storage });

// Report issue
router.post("/report", upload.single("image"), async(req, res) => {
    const issue = new Issue({
        title: req.body.title,
        description: req.body.description,
        category: req.body.category,
        image: req.file.filename,
        reportedBy: req.body.reportedBy
    });

    await issue.save();
    res.send("Issue reported successfully");
});

// Get all issues
router.get("/", async(req, res) => {
    const issues = await Issue.find();
    res.json(issues);
});

// Update issue status (Admin / Authority)
router.put("/update/:id", async(req, res) => {
    await Issue.findByIdAndUpdate(req.params.id, {
        status: req.body.status
    });
    res.send("Status updated");
});

module.exports = router;