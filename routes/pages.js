const express = require("express");
const router = express.Router();

// Static page routes
router.get("/products", (req, res) => res.render("products"));
router.get("/contact", (req, res) => res.render("contact"));
router.get("/aboutus", (req, res) => res.render("aboutus"));

module.exports = router;
