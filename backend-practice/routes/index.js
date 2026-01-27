const express = require("express");
const router = express.Router();

router.get("/", (req,res) =>{
	res.send("Backend is running");
});

router.get("/health", (req,res) =>{
res.json({status: "OK", service: "backend-pratice" });
});

module.exports = router;
