const express = require("express");
const router = express.Router();
const {
  createTransaction,
  getTransactions,
} = require("../controllers/transactionController");

const { protect, authorize } = require("../middlewares/authMiddleware");

// All routes protected
router.use(protect);

// Create transaction → only admin & analyst
router.post("/", authorize("admin", "analyst"), createTransaction);

// Get transactions → any logged in user
router.get("/", getTransactions);

module.exports = router;