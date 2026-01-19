const express = require("express");
const router = express.Router();

/* =======================
   PAGE ROUTES
======================= */

router.get("/", (req, res) => {
    res.render("user/index");
});

router.get("/donations", (req, res) => {
    res.render("user/donation");
});

router.get("/about", (req, res) => {
    res.render("user/about");
});

router.get("/contact", (req, res) => {
    res.render("user/contact");
});

// PARTNER PAGE
router.get("/partner", (req, res) => {
    res.render("user/partner");
});

//initiatives page
router.get("/initiatives", (req, res) => {
    res.render("user/initiatives");
});

//Blog page
router.get("/blog", (req, res) => {
    res.render("user/blog");
});




// HANDLE PARTNER FORM SUBMISSION
router.post("/partner", (req, res) => {
    const { name, email, organization, message } = req.body;

    // Simple validation
    if (!name || !email || !organization || !message) {
        return res.send("❌ All fields are required");
    }

    // Save to database (assuming you have a 'partners' table)
    const sql = `
        INSERT INTO partners (name, email, organization, message)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [name, email, organization, message], (err, result) => {
        if (err) {
            console.error("❌ Partner form error:", err);
            return res.send("Failed to submit your request");
        }

        res.send("✅ Partner form submitted successfully");
    });
});



/* =======================
   DONATION FORM (POST)
======================= */

router.post("/donation", (req, res) => {
    const { name, email, phone, amount } = req.body;

    console.log(name, email, phone, amount);

    res.send("✅ Donation form submitted successfully");
});



router.post("/donation", (req, res) => {
    const { name, email, phone, amount } = req.body;

    console.log("Donation Data:", {
        name,
        email,
        phone,
        amount
    });

    res.send("Thank you for your donation! (Payment coming soon)");
});




module.exports = router;
