const express = require("express");
const { bfhl, health } = require("./controller");

const router = express.Router();

router.get("/health", health);
router.post("/bfhl", bfhl);

module.exports = router;
