const express = require("express");
const router = express.Router();
const { getDashboardSummary } = require("../controllers/dashboardController");
const { protect } = require("../middlewares/authMiddleware");

// All routes protected
router.use(protect);

// Dashboard summary
router.get("/", getDashboardSummary);

module.exports = router;